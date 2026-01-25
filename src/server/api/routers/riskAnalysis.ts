import { z } from "zod";
import { TRPCError } from "@trpc/server";

import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";
import { analyzeHealthRisk } from "~/server/services/geminiAnalysis";

export const riskAnalysisRouter = createTRPCRouter({
  // Analyze health risk for a specific health record
  analyze: protectedProcedure
    .input(z.object({ healthRecordId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // Get the health record with user data
      const healthRecord = await ctx.db.healthRecord.findFirst({
        where: {
          id: input.healthRecordId,
          userId: ctx.session.user.id,
        },
        include: {
          user: {
            select: {
              dateOfBirth: true,
              gender: true,
            },
          },
        },
      });

      if (!healthRecord) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Health record not found",
        });
      }

      // Calculate age if date of birth is available
      let age: number | null = null;
      if (healthRecord.user.dateOfBirth) {
        const today = new Date();
        const birthDate = new Date(healthRecord.user.dateOfBirth);
        age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        if (
          monthDiff < 0 ||
          (monthDiff === 0 && today.getDate() < birthDate.getDate())
        ) {
          age--;
        }
      }

      // Prepare data for AI analysis
      const healthData = {
        systolicBP: healthRecord.systolicBP,
        diastolicBP: healthRecord.diastolicBP,
        heartRate: healthRecord.heartRate,
        fastingGlucose: healthRecord.fastingGlucose,
        randomGlucose: healthRecord.randomGlucose,
        hba1c: healthRecord.hba1c,
        weight: healthRecord.weight,
        height: healthRecord.height,
        bmi: healthRecord.bmi,
        totalCholesterol: healthRecord.totalCholesterol,
        ldlCholesterol: healthRecord.ldlCholesterol,
        hdlCholesterol: healthRecord.hdlCholesterol,
        triglycerides: healthRecord.triglycerides,
        smokingStatus: healthRecord.smokingStatus,
        alcoholConsumption: healthRecord.alcoholConsumption,
        physicalActivityLevel: healthRecord.physicalActivityLevel,
        age,
        gender: healthRecord.user.gender,
      };

      // Call Gemini AI for analysis
      const analysisResult = await analyzeHealthRisk(healthData);

      // Save the analysis result
      const riskAnalysis = await ctx.db.riskAnalysis.create({
        data: {
          userId: ctx.session.user.id,
          healthRecordId: input.healthRecordId,
          diabetesRisk: analysisResult.diabetesRisk,
          hypertensionRisk: analysisResult.hypertensionRisk,
          overallRisk: analysisResult.overallRisk,
          summary: analysisResult.summary,
          recommendations: analysisResult.recommendations.join("\n"),
          warnings: analysisResult.warnings.join("\n"),
          modelUsed: "gemini-1.5-flash",
          rawResponse: JSON.parse(JSON.stringify(analysisResult)),
        },
      });

      return {
        ...riskAnalysis,
        recommendationsList: analysisResult.recommendations,
        warningsList: analysisResult.warnings,
      };
    }),

  // Get the latest risk analysis for the current user
  getLatest: protectedProcedure.query(async ({ ctx }) => {
    const analysis = await ctx.db.riskAnalysis.findFirst({
      where: { userId: ctx.session.user.id },
      orderBy: { analysisDate: "desc" },
      include: {
        healthRecord: true,
      },
    });

    if (!analysis) return null;

    return {
      ...analysis,
      recommendationsList: analysis.recommendations?.split("\n") ?? [],
      warningsList: analysis.warnings?.split("\n").filter(Boolean) ?? [],
    };
  }),

  // Get risk analysis for a specific health record
  getByHealthRecord: protectedProcedure
    .input(z.object({ healthRecordId: z.string() }))
    .query(async ({ ctx, input }) => {
      const analyses = await ctx.db.riskAnalysis.findMany({
        where: {
          healthRecordId: input.healthRecordId,
          userId: ctx.session.user.id,
        },
        orderBy: { analysisDate: "desc" },
      });

      return analyses.map((analysis) => ({
        ...analysis,
        recommendationsList: analysis.recommendations?.split("\n") ?? [],
        warningsList: analysis.warnings?.split("\n").filter(Boolean) ?? [],
      }));
    }),

  // Get analysis history
  getHistory: protectedProcedure
    .input(
      z
        .object({
          limit: z.number().min(1).max(50).default(10),
        })
        .optional()
    )
    .query(async ({ ctx, input }) => {
      const analyses = await ctx.db.riskAnalysis.findMany({
        where: { userId: ctx.session.user.id },
        orderBy: { analysisDate: "desc" },
        take: input?.limit ?? 10,
        include: {
          healthRecord: {
            select: {
              recordDate: true,
              systolicBP: true,
              diastolicBP: true,
              fastingGlucose: true,
              bmi: true,
            },
          },
        },
      });

      return analyses;
    }),
});
