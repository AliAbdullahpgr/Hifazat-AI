import { GoogleGenerativeAI } from "@google/generative-ai";
import { env } from "~/env";

const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);

export interface HealthData {
  systolicBP?: number | null;
  diastolicBP?: number | null;
  heartRate?: number | null;
  fastingGlucose?: number | null;
  randomGlucose?: number | null;
  hba1c?: number | null;
  weight?: number | null;
  height?: number | null;
  bmi?: number | null;
  totalCholesterol?: number | null;
  ldlCholesterol?: number | null;
  hdlCholesterol?: number | null;
  triglycerides?: number | null;
  smokingStatus?: string | null;
  alcoholConsumption?: string | null;
  physicalActivityLevel?: string | null;
  age?: number | null;
  gender?: string | null;
}

export interface RiskAnalysisResult {
  diabetesRisk: number;
  hypertensionRisk: number;
  overallRisk: number;
  summary: string;
  recommendations: string[];
  warnings: string[];
}

function formatHealthDataForPrompt(data: HealthData): string {
  const lines: string[] = [];

  if (data.age) lines.push(`Age: ${data.age} years`);
  if (data.gender) lines.push(`Gender: ${data.gender}`);

  // Blood Pressure
  if (data.systolicBP && data.diastolicBP) {
    lines.push(`Blood Pressure: ${data.systolicBP}/${data.diastolicBP} mmHg`);
  }
  if (data.heartRate) lines.push(`Heart Rate: ${data.heartRate} bpm`);

  // Blood Sugar
  if (data.fastingGlucose) {
    lines.push(`Fasting Glucose: ${data.fastingGlucose} mg/dL`);
  }
  if (data.randomGlucose) {
    lines.push(`Random Glucose: ${data.randomGlucose} mg/dL`);
  }
  if (data.hba1c) lines.push(`HbA1c: ${data.hba1c}%`);

  // Body Measurements
  if (data.weight) lines.push(`Weight: ${data.weight} kg`);
  if (data.height) lines.push(`Height: ${data.height} cm`);
  if (data.bmi) lines.push(`BMI: ${data.bmi}`);

  // Lipids
  if (data.totalCholesterol) {
    lines.push(`Total Cholesterol: ${data.totalCholesterol} mg/dL`);
  }
  if (data.ldlCholesterol) {
    lines.push(`LDL Cholesterol: ${data.ldlCholesterol} mg/dL`);
  }
  if (data.hdlCholesterol) {
    lines.push(`HDL Cholesterol: ${data.hdlCholesterol} mg/dL`);
  }
  if (data.triglycerides) {
    lines.push(`Triglycerides: ${data.triglycerides} mg/dL`);
  }

  // Lifestyle
  if (data.smokingStatus) lines.push(`Smoking Status: ${data.smokingStatus}`);
  if (data.alcoholConsumption) {
    lines.push(`Alcohol Consumption: ${data.alcoholConsumption}`);
  }
  if (data.physicalActivityLevel) {
    lines.push(`Physical Activity: ${data.physicalActivityLevel}`);
  }

  return lines.length > 0 ? lines.join("\n") : "No health data available";
}

export async function analyzeHealthRisk(
  healthData: HealthData
): Promise<RiskAnalysisResult> {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const healthDataStr = formatHealthDataForPrompt(healthData);

  const prompt = `You are a health risk assessment AI. Analyze the following health data and provide a risk assessment for diabetes and hypertension.

HEALTH DATA:
${healthDataStr}

Based on medical guidelines (CDC, WHO, ADA), analyze this data and respond in the following JSON format ONLY (no markdown, no code blocks):

{
  "diabetesRisk": <number 0-100>,
  "hypertensionRisk": <number 0-100>,
  "overallRisk": <number 0-100>,
  "summary": "<brief 2-3 sentence summary of overall health status>",
  "recommendations": ["<recommendation 1>", "<recommendation 2>", "<recommendation 3>"],
  "warnings": ["<any critical warning signs if present, otherwise empty array>"]
}

RISK SCORING GUIDELINES:
- Diabetes Risk: Consider fasting glucose (>100 prediabetes, >126 diabetes), HbA1c (>5.7% prediabetes, >6.5% diabetes), BMI, family history factors
- Hypertension Risk: Consider blood pressure (>120/80 elevated, >130/80 stage 1, >140/90 stage 2), lifestyle factors
- Overall Risk: Weighted average considering both conditions and cardiovascular factors

Be specific with recommendations based on the actual values provided. If data is limited, note this in the summary.`;

  try {
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    // Clean up the response - remove any markdown code blocks if present
    let cleanText = text.trim();
    if (cleanText.startsWith("```")) {
      cleanText = cleanText.replace(/```json?\n?/g, "").replace(/```\n?/g, "");
    }

    const parsed = JSON.parse(cleanText) as RiskAnalysisResult;

    // Validate and clamp values
    return {
      diabetesRisk: Math.min(100, Math.max(0, parsed.diabetesRisk || 0)),
      hypertensionRisk: Math.min(100, Math.max(0, parsed.hypertensionRisk || 0)),
      overallRisk: Math.min(100, Math.max(0, parsed.overallRisk || 0)),
      summary: parsed.summary || "Unable to generate summary",
      recommendations: Array.isArray(parsed.recommendations)
        ? parsed.recommendations
        : [],
      warnings: Array.isArray(parsed.warnings) ? parsed.warnings : [],
    };
  } catch (error) {
    console.error("Gemini API error:", error);

    // Return a fallback response
    return {
      diabetesRisk: 0,
      hypertensionRisk: 0,
      overallRisk: 0,
      summary:
        "Unable to analyze health data at this time. Please try again later.",
      recommendations: ["Please consult with a healthcare provider"],
      warnings: [],
    };
  }
}
