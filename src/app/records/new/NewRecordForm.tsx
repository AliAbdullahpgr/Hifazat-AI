"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "~/trpc/react";
import { Button, Input, Select } from "~/app/_components/ui";

export function NewRecordForm() {
  const router = useRouter();
  const [error, setError] = useState("");

  const createMutation = api.healthRecord.create.useMutation({
    onSuccess: (data) => {
      router.push(`/records/${data.id}`);
    },
    onError: (err) => {
      setError(err.message || "Failed to create record");
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    const formData = new FormData(e.currentTarget);
    
    const parseNumber = (value: FormDataEntryValue | null) => {
      if (!value || value === "") return undefined;
      const num = parseFloat(value.toString());
      return isNaN(num) ? undefined : num;
    };

    const parseString = (value: FormDataEntryValue | null) => {
      if (!value || value === "") return undefined;
      return value.toString();
    };

    createMutation.mutate({
      recordDate: new Date(),
      systolicBP: parseNumber(formData.get("systolicBP")),
      diastolicBP: parseNumber(formData.get("diastolicBP")),
      heartRate: parseNumber(formData.get("heartRate")),
      fastingGlucose: parseNumber(formData.get("fastingGlucose")),
      randomGlucose: parseNumber(formData.get("randomGlucose")),
      hba1c: parseNumber(formData.get("hba1c")),
      weight: parseNumber(formData.get("weight")),
      height: parseNumber(formData.get("height")),
      waistCircumference: parseNumber(formData.get("waistCircumference")),
      totalCholesterol: parseNumber(formData.get("totalCholesterol")),
      ldlCholesterol: parseNumber(formData.get("ldlCholesterol")),
      hdlCholesterol: parseNumber(formData.get("hdlCholesterol")),
      triglycerides: parseNumber(formData.get("triglycerides")),
      smokingStatus: parseString(formData.get("smokingStatus")) as "never" | "former" | "current" | undefined,
      alcoholConsumption: parseString(formData.get("alcoholConsumption")) as "none" | "moderate" | "heavy" | undefined,
      physicalActivityLevel: parseString(formData.get("physicalActivityLevel")) as "sedentary" | "light" | "moderate" | "active" | undefined,
      notes: parseString(formData.get("notes")),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/records" className="text-gray-500 hover:text-gray-700">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Add Health Record</h1>
          <p className="text-gray-600">Enter your latest health measurements</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-lg">{error}</div>
        )}

        {/* Vital Signs */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Vital Signs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              id="systolicBP"
              name="systolicBP"
              label="Systolic BP (mmHg)"
              type="number"
              min={60}
              max={250}
              placeholder="e.g., 120"
              helpText="Top number, 60-250"
            />
            <Input
              id="diastolicBP"
              name="diastolicBP"
              label="Diastolic BP (mmHg)"
              type="number"
              min={40}
              max={150}
              placeholder="e.g., 80"
              helpText="Bottom number, 40-150"
            />
            <Input
              id="heartRate"
              name="heartRate"
              label="Heart Rate (bpm)"
              type="number"
              min={30}
              max={220}
              placeholder="e.g., 72"
              helpText="Beats per minute, 30-220"
            />
          </div>
        </div>

        {/* Blood Sugar */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Blood Sugar</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              id="fastingGlucose"
              name="fastingGlucose"
              label="Fasting Glucose (mg/dL)"
              type="number"
              min={20}
              max={600}
              step="0.1"
              placeholder="e.g., 95"
              helpText="After 8+ hours fasting"
            />
            <Input
              id="randomGlucose"
              name="randomGlucose"
              label="Random Glucose (mg/dL)"
              type="number"
              min={20}
              max={600}
              step="0.1"
              placeholder="e.g., 140"
              helpText="Any time of day"
            />
            <Input
              id="hba1c"
              name="hba1c"
              label="HbA1c (%)"
              type="number"
              min={3}
              max={15}
              step="0.1"
              placeholder="e.g., 5.4"
              helpText="3-month average, 3-15%"
            />
          </div>
        </div>

        {/* Body Measurements */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Body Measurements</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              id="weight"
              name="weight"
              label="Weight (kg)"
              type="number"
              min={20}
              max={500}
              step="0.1"
              placeholder="e.g., 70"
            />
            <Input
              id="height"
              name="height"
              label="Height (cm)"
              type="number"
              min={50}
              max={300}
              step="0.1"
              placeholder="e.g., 170"
            />
            <Input
              id="waistCircumference"
              name="waistCircumference"
              label="Waist Circumference (cm)"
              type="number"
              min={40}
              max={200}
              step="0.1"
              placeholder="e.g., 85"
            />
          </div>
        </div>

        {/* Lipid Profile */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Lipid Profile (Cholesterol)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              id="totalCholesterol"
              name="totalCholesterol"
              label="Total Cholesterol (mg/dL)"
              type="number"
              min={50}
              max={500}
              step="0.1"
              placeholder="e.g., 180"
            />
            <Input
              id="ldlCholesterol"
              name="ldlCholesterol"
              label="LDL Cholesterol (mg/dL)"
              type="number"
              min={20}
              max={400}
              step="0.1"
              placeholder="e.g., 100"
              helpText="Bad cholesterol"
            />
            <Input
              id="hdlCholesterol"
              name="hdlCholesterol"
              label="HDL Cholesterol (mg/dL)"
              type="number"
              min={10}
              max={150}
              step="0.1"
              placeholder="e.g., 55"
              helpText="Good cholesterol"
            />
            <Input
              id="triglycerides"
              name="triglycerides"
              label="Triglycerides (mg/dL)"
              type="number"
              min={20}
              max={1000}
              step="0.1"
              placeholder="e.g., 150"
            />
          </div>
        </div>

        {/* Lifestyle */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Lifestyle Factors</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Select
              id="smokingStatus"
              name="smokingStatus"
              label="Smoking Status"
              options={[
                { value: "never", label: "Never smoked" },
                { value: "former", label: "Former smoker" },
                { value: "current", label: "Current smoker" },
              ]}
            />
            <Select
              id="alcoholConsumption"
              name="alcoholConsumption"
              label="Alcohol Consumption"
              options={[
                { value: "none", label: "None" },
                { value: "moderate", label: "Moderate" },
                { value: "heavy", label: "Heavy" },
              ]}
            />
            <Select
              id="physicalActivityLevel"
              name="physicalActivityLevel"
              label="Physical Activity"
              options={[
                { value: "sedentary", label: "Sedentary" },
                { value: "light", label: "Light (1-2 days/week)" },
                { value: "moderate", label: "Moderate (3-4 days/week)" },
                { value: "active", label: "Active (5+ days/week)" },
              ]}
            />
          </div>
        </div>

        {/* Notes */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Additional Notes</h2>
          <textarea
            id="notes"
            name="notes"
            rows={3}
            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-cyan-500 focus:ring-cyan-500 sm:text-sm px-3 py-2 border"
            placeholder="Any additional information about your health or symptoms..."
          />
        </div>

        {/* Submit */}
        <div className="flex justify-end gap-4">
          <Link href="/records">
            <Button variant="secondary" type="button">Cancel</Button>
          </Link>
          <Button type="submit" loading={createMutation.isPending}>
            Save Record
          </Button>
        </div>
      </form>
    </div>
  );
}
