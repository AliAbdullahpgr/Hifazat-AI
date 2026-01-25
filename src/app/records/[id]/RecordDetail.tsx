"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "~/trpc/react";
import { Button, RiskIndicator } from "~/app/_components/ui";

interface RecordDetailProps {
  recordId: string;
}

export function RecordDetail({ recordId }: RecordDetailProps) {
  const router = useRouter();
  const utils = api.useUtils();

  const { data: record, isLoading } = api.healthRecord.getById.useQuery({ id: recordId });

  const deleteMutation = api.healthRecord.delete.useMutation({
    onSuccess: () => {
      router.push("/records");
    },
  });

  const analyzeMutation = api.riskAnalysis.analyze.useMutation({
    onSuccess: () => {
      utils.healthRecord.getById.invalidate({ id: recordId });
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-600"></div>
      </div>
    );
  }

  if (!record) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Record not found</p>
        <Link href="/records" className="text-cyan-600 hover:underline mt-2 inline-block">
          Back to records
        </Link>
      </div>
    );
  }

  const latestAnalysis = record.riskAnalyses[0];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/records" className="text-gray-500 hover:text-gray-700">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Health Record</h1>
            <p className="text-gray-600">
              Recorded on {new Date(record.recordDate).toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            onClick={() => {
              if (confirm("Are you sure you want to delete this record?")) {
                deleteMutation.mutate({ id: recordId });
              }
            }}
            loading={deleteMutation.isPending}
          >
            Delete
          </Button>
          <Button
            onClick={() => analyzeMutation.mutate({ healthRecordId: recordId })}
            loading={analyzeMutation.isPending}
          >
            {latestAnalysis ? "Re-analyze" : "Analyze Risk"}
          </Button>
        </div>
      </div>

      {/* Risk Analysis */}
      {latestAnalysis && (
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">AI Risk Assessment</h2>
          <div className="flex justify-around mb-6">
            <RiskIndicator score={latestAnalysis.diabetesRisk ?? 0} label="Diabetes Risk" size="lg" />
            <RiskIndicator score={latestAnalysis.hypertensionRisk ?? 0} label="Hypertension Risk" size="lg" />
            <RiskIndicator score={latestAnalysis.overallRisk ?? 0} label="Overall Risk" size="lg" />
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <h3 className="font-medium text-gray-900 mb-2">Summary</h3>
              <p className="text-gray-700">{latestAnalysis.summary}</p>
            </div>

            {latestAnalysis.warnings && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <h3 className="font-medium text-red-800 mb-2">⚠️ Warnings</h3>
                <ul className="list-disc list-inside text-red-700 space-y-1">
                  {latestAnalysis.warnings.split("\n").filter(Boolean).map((warning, i) => (
                    <li key={i}>{warning}</li>
                  ))}
                </ul>
              </div>
            )}

            {latestAnalysis.recommendations && (
              <div className="p-4 bg-cyan-50 border border-cyan-200 rounded-lg">
                <h3 className="font-medium text-cyan-800 mb-2">💡 Recommendations</h3>
                <ul className="list-disc list-inside text-cyan-700 space-y-1">
                  {latestAnalysis.recommendations.split("\n").filter(Boolean).map((rec, i) => (
                    <li key={i}>{rec}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Health Data */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Vital Signs */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Vital Signs</h2>
          <dl className="space-y-3">
            <div className="flex justify-between">
              <dt className="text-gray-500">Blood Pressure</dt>
              <dd className="font-medium text-gray-900">
                {record.systolicBP && record.diastolicBP
                  ? `${record.systolicBP}/${record.diastolicBP} mmHg`
                  : "-"}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Heart Rate</dt>
              <dd className="font-medium text-gray-900">
                {record.heartRate ? `${record.heartRate} bpm` : "-"}
              </dd>
            </div>
          </dl>
        </div>

        {/* Blood Sugar */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Blood Sugar</h2>
          <dl className="space-y-3">
            <div className="flex justify-between">
              <dt className="text-gray-500">Fasting Glucose</dt>
              <dd className="font-medium text-gray-900">
                {record.fastingGlucose ? `${record.fastingGlucose} mg/dL` : "-"}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Random Glucose</dt>
              <dd className="font-medium text-gray-900">
                {record.randomGlucose ? `${record.randomGlucose} mg/dL` : "-"}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">HbA1c</dt>
              <dd className="font-medium text-gray-900">
                {record.hba1c ? `${record.hba1c}%` : "-"}
              </dd>
            </div>
          </dl>
        </div>

        {/* Body Measurements */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Body Measurements</h2>
          <dl className="space-y-3">
            <div className="flex justify-between">
              <dt className="text-gray-500">Weight</dt>
              <dd className="font-medium text-gray-900">
                {record.weight ? `${record.weight} kg` : "-"}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Height</dt>
              <dd className="font-medium text-gray-900">
                {record.height ? `${record.height} cm` : "-"}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">BMI</dt>
              <dd className="font-medium text-gray-900">
                {record.bmi ? record.bmi.toFixed(1) : "-"}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Waist Circumference</dt>
              <dd className="font-medium text-gray-900">
                {record.waistCircumference ? `${record.waistCircumference} cm` : "-"}
              </dd>
            </div>
          </dl>
        </div>

        {/* Lipid Profile */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Lipid Profile</h2>
          <dl className="space-y-3">
            <div className="flex justify-between">
              <dt className="text-gray-500">Total Cholesterol</dt>
              <dd className="font-medium text-gray-900">
                {record.totalCholesterol ? `${record.totalCholesterol} mg/dL` : "-"}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">LDL (Bad)</dt>
              <dd className="font-medium text-gray-900">
                {record.ldlCholesterol ? `${record.ldlCholesterol} mg/dL` : "-"}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">HDL (Good)</dt>
              <dd className="font-medium text-gray-900">
                {record.hdlCholesterol ? `${record.hdlCholesterol} mg/dL` : "-"}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Triglycerides</dt>
              <dd className="font-medium text-gray-900">
                {record.triglycerides ? `${record.triglycerides} mg/dL` : "-"}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Lifestyle */}
      <div className="bg-white rounded-xl shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Lifestyle Factors</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-500">Smoking</p>
            <p className="font-medium text-gray-900 capitalize">{record.smokingStatus ?? "-"}</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-500">Alcohol</p>
            <p className="font-medium text-gray-900 capitalize">{record.alcoholConsumption ?? "-"}</p>
          </div>
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-500">Physical Activity</p>
            <p className="font-medium text-gray-900 capitalize">{record.physicalActivityLevel ?? "-"}</p>
          </div>
        </div>
      </div>

      {/* Notes */}
      {record.notes && (
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Notes</h2>
          <p className="text-gray-700 whitespace-pre-wrap">{record.notes}</p>
        </div>
      )}
    </div>
  );
}
