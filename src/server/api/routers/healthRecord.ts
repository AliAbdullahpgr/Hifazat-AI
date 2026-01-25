import { z } from "zod";
import { TRPCError } from "@trpc/server";

import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";
import {
  healthRecordSchema,
  healthRecordUpdateSchema,
  calculateBMI,
} from "~/lib/validations";

export const healthRecordRouter = createTRPCRouter({
  // Create a new health record
  create: protectedProcedure
    .input(healthRecordSchema)
    .mutation(async ({ ctx, input }) => {
      const bmi = calculateBMI(input.weight, input.height);

      const record = await ctx.db.healthRecord.create({
        data: {
          userId: ctx.session.user.id,
          ...input,
          bmi,
        },
      });

      return record;
    }),

  // Get all health records for the current user
  getAll: protectedProcedure
    .input(
      z
        .object({
          limit: z.number().min(1).max(100).default(20),
          cursor: z.string().optional(),
        })
        .optional()
    )
    .query(async ({ ctx, input }) => {
      const limit = input?.limit ?? 20;
      const cursor = input?.cursor;

      const records = await ctx.db.healthRecord.findMany({
        where: { userId: ctx.session.user.id },
        take: limit + 1,
        cursor: cursor ? { id: cursor } : undefined,
        orderBy: { recordDate: "desc" },
        include: {
          riskAnalyses: {
            orderBy: { analysisDate: "desc" },
            take: 1,
          },
        },
      });

      let nextCursor: string | undefined;
      if (records.length > limit) {
        const nextItem = records.pop();
        nextCursor = nextItem?.id;
      }

      return { records, nextCursor };
    }),

  // Get a single health record by ID
  getById: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const record = await ctx.db.healthRecord.findFirst({
        where: {
          id: input.id,
          userId: ctx.session.user.id,
        },
        include: {
          riskAnalyses: {
            orderBy: { analysisDate: "desc" },
          },
        },
      });

      if (!record) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Health record not found",
        });
      }

      return record;
    }),

  // Get the latest health record
  getLatest: protectedProcedure.query(async ({ ctx }) => {
    const record = await ctx.db.healthRecord.findFirst({
      where: { userId: ctx.session.user.id },
      orderBy: { recordDate: "desc" },
      include: {
        riskAnalyses: {
          orderBy: { analysisDate: "desc" },
          take: 1,
        },
      },
    });

    return record;
  }),

  // Update a health record
  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        data: healthRecordUpdateSchema,
      })
    )
    .mutation(async ({ ctx, input }) => {
      // Verify ownership
      const existing = await ctx.db.healthRecord.findFirst({
        where: {
          id: input.id,
          userId: ctx.session.user.id,
        },
      });

      if (!existing) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Health record not found",
        });
      }

      // Calculate BMI if weight or height is updated
      const weight = input.data.weight ?? existing.weight;
      const height = input.data.height ?? existing.height;
      const bmi = calculateBMI(weight, height);

      const record = await ctx.db.healthRecord.update({
        where: { id: input.id },
        data: {
          ...input.data,
          bmi,
        },
      });

      return record;
    }),

  // Delete a health record
  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // Verify ownership
      const existing = await ctx.db.healthRecord.findFirst({
        where: {
          id: input.id,
          userId: ctx.session.user.id,
        },
      });

      if (!existing) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Health record not found",
        });
      }

      await ctx.db.healthRecord.delete({
        where: { id: input.id },
      });

      return { success: true };
    }),

  // Get health trends/statistics
  getStats: protectedProcedure.query(async ({ ctx }) => {
    const records = await ctx.db.healthRecord.findMany({
      where: { userId: ctx.session.user.id },
      orderBy: { recordDate: "desc" },
      take: 30,
      select: {
        recordDate: true,
        systolicBP: true,
        diastolicBP: true,
        fastingGlucose: true,
        hba1c: true,
        bmi: true,
        weight: true,
      },
    });

    const totalRecords = await ctx.db.healthRecord.count({
      where: { userId: ctx.session.user.id },
    });

    const latestAnalysis = await ctx.db.riskAnalysis.findFirst({
      where: { userId: ctx.session.user.id },
      orderBy: { analysisDate: "desc" },
    });

    return {
      records: records.reverse(),
      totalRecords,
      latestAnalysis,
    };
  }),
});
