import { z } from "zod";

// ============ AUTH SCHEMAS ============
export const signUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100, "Password too long"),
});

export const signInSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

// ============ USER PROFILE SCHEMAS ============
export const updateProfileSchema = z.object({
  name: z.string().min(2).optional(),
  dateOfBirth: z.date().optional(),
  gender: z.enum(["male", "female", "other"]).optional(),
});

// ============ HEALTH RECORD SCHEMAS ============
// Clinical validation ranges based on medical standards
export const healthRecordSchema = z.object({
  recordDate: z.date().default(() => new Date()),

  // Vital Signs with clinical ranges
  systolicBP: z
    .number()
    .min(60, "Systolic BP too low")
    .max(250, "Systolic BP too high")
    .optional(),
  diastolicBP: z
    .number()
    .min(40, "Diastolic BP too low")
    .max(150, "Diastolic BP too high")
    .optional(),
  heartRate: z
    .number()
    .min(30, "Heart rate too low")
    .max(220, "Heart rate too high")
    .optional(),

  // Blood Sugar Metrics
  fastingGlucose: z
    .number()
    .min(20, "Fasting glucose too low")
    .max(600, "Fasting glucose too high")
    .optional(),
  randomGlucose: z
    .number()
    .min(20, "Random glucose too low")
    .max(600, "Random glucose too high")
    .optional(),
  hba1c: z
    .number()
    .min(3, "HbA1c too low")
    .max(15, "HbA1c too high")
    .optional(),

  // Body Measurements
  weight: z
    .number()
    .min(20, "Weight too low")
    .max(500, "Weight too high")
    .optional(),
  height: z
    .number()
    .min(50, "Height too low")
    .max(300, "Height too high")
    .optional(),
  waistCircumference: z
    .number()
    .min(40, "Waist too small")
    .max(200, "Waist too large")
    .optional(),

  // Lipid Profile
  totalCholesterol: z
    .number()
    .min(50, "Total cholesterol too low")
    .max(500, "Total cholesterol too high")
    .optional(),
  ldlCholesterol: z
    .number()
    .min(20, "LDL too low")
    .max(400, "LDL too high")
    .optional(),
  hdlCholesterol: z
    .number()
    .min(10, "HDL too low")
    .max(150, "HDL too high")
    .optional(),
  triglycerides: z
    .number()
    .min(20, "Triglycerides too low")
    .max(1000, "Triglycerides too high")
    .optional(),

  // Lifestyle Factors
  smokingStatus: z.enum(["never", "former", "current"]).optional(),
  alcoholConsumption: z.enum(["none", "moderate", "heavy"]).optional(),
  physicalActivityLevel: z
    .enum(["sedentary", "light", "moderate", "active"])
    .optional(),

  // Notes
  notes: z.string().max(1000).optional(),
});

export const healthRecordUpdateSchema = healthRecordSchema.partial();

// Helper function to calculate BMI
export function calculateBMI(
  weight: number | null | undefined,
  height: number | null | undefined
): number | null {
  if (!weight || !height) return null;
  const heightInMeters = height / 100;
  return Math.round((weight / (heightInMeters * heightInMeters)) * 10) / 10;
}

// ============ TYPES ============
export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type HealthRecordInput = z.infer<typeof healthRecordSchema>;
export type HealthRecordUpdateInput = z.infer<typeof healthRecordUpdateSchema>;
