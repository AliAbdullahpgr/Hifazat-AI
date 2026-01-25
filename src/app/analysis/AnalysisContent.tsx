"use client";

import Link from "next/link";
import { api } from "~/trpc/react";
import { Button, RiskIndicator } from "~/app/_components/ui";

export function AnalysisContent() {
  const utils = api.useUtils();

  const { data: latestRecord } = api.healthRecord.getLatest.useQuery();
  const { data: latestAnalysis, isLoading } = api.riskAnalysis.getLatest.useQuery();
  const { data: analysisHistory } = api.riskAnalysis.getHistory.useQuery({ limit: 10 });

  const analyzeMutation = api.riskAnalysis.analyze.useMutation({
    onSuccess: () => {
      utils.riskAnalysis.getLatest.invalidate();
      utils.riskAnalysis.getHistory.invalidate();
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">AI Health Analysis</h1>
        <p className="text-gray-600">Get AI-powered insights about your health risks</p>
      </div>

      {!latestRecord ? (
        <div className="bg-white rounded-xl shadow p-12 text-center">
          <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No health records to analyze</h3>
          <p className="text-gray-500 mb-6">Add a health record first to get AI-powered risk analysis</p>
          <Link href="/records/new">
            <Button>Add Health Record</Button>
          </Link>
        </div>
      ) : (
        <>
          {/* Analyze Button */}
          <div className="bg-white rounded-xl shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Run New Analysis</h2>
                <p className="text-gray-600">
                  Analyze your latest record from{" "}
                  {new Date(latestRecord.recordDate).toLocaleDateString()}
                </p>
              </div>
              <Button
                onClick={() => analyzeMutation.mutate({ healthRecordId: latestRecord.id })}
                loading={analyzeMutation.isPending}
              >
                {latestAnalysis ? "Re-analyze" : "Analyze Now"}
              </Button>
            </div>
          </div>

          {/* Latest Analysis Results */}
          {latestAnalysis && (
            <div className="bg-white rounded-xl shadow p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Latest Analysis Results</h2>
                <span className="text-sm text-gray-500">
                  {new Date(latestAnalysis.analysisDate).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>

              {/* Risk Scores */}
              <div className="flex justify-around mb-8">
                <RiskIndicator
                  score={latestAnalysis.diabetesRisk ?? 0}
                  label="Diabetes Risk"
                  size="lg"
                />
                <RiskIndicator
                  score={latestAnalysis.hypertensionRisk ?? 0}
                  label="Hypertension Risk"
                  size="lg"
                />
                <RiskIndicator
                  score={latestAnalysis.overallRisk ?? 0}
                  label="Overall Risk"
                  size="lg"
                />
              </div>

              {/* Summary */}
              <div className="space-y-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-medium text-gray-900 mb-2">Summary</h3>
                  <p className="text-gray-700">{latestAnalysis.summary}</p>
                </div>

                {/* Warnings */}
                {latestAnalysis.warningsList && latestAnalysis.warningsList.length > 0 && latestAnalysis.warningsList[0] && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                    <h3 className="font-medium text-red-800 mb-2">⚠️ Warnings</h3>
                    <ul className="list-disc list-inside text-red-700 space-y-1">
                      {latestAnalysis.warningsList.map((warning, i) => (
                        <li key={i}>{warning}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Recommendations */}
                {latestAnalysis.recommendationsList && latestAnalysis.recommendationsList.length > 0 && (
                  <div className="p-4 bg-cyan-50 border border-cyan-200 rounded-lg">
                    <h3 className="font-medium text-cyan-800 mb-2">💡 Recommendations</h3>
                    <ul className="list-disc list-inside text-cyan-700 space-y-1">
                      {latestAnalysis.recommendationsList.map((rec, i) => (
                        <li key={i}>{rec}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Analysis History */}
          {analysisHistory && analysisHistory.length > 0 && (
            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Analysis History</h2>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Diabetes</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Hypertension</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Overall</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Record Data</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {analysisHistory.map((analysis) => (
                      <tr key={analysis.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {new Date(analysis.analysisDate).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3">
                          <RiskBadge score={analysis.diabetesRisk ?? 0} />
                        </td>
                        <td className="px-4 py-3">
                          <RiskBadge score={analysis.hypertensionRisk ?? 0} />
                        </td>
                        <td className="px-4 py-3">
                          <RiskBadge score={analysis.overallRisk ?? 0} />
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {analysis.healthRecord.systolicBP && analysis.healthRecord.diastolicBP && (
                            <span className="mr-3">BP: {analysis.healthRecord.systolicBP}/{analysis.healthRecord.diastolicBP}</span>
                          )}
                          {analysis.healthRecord.fastingGlucose && (
                            <span className="mr-3">Glucose: {analysis.healthRecord.fastingGlucose}</span>
                          )}
                          {analysis.healthRecord.bmi && (
                            <span>BMI: {analysis.healthRecord.bmi.toFixed(1)}</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function RiskBadge({ score }: { score: number }) {
  const className =
    score < 30
      ? "bg-green-100 text-green-800"
      : score < 60
      ? "bg-yellow-100 text-yellow-800"
      : "bg-red-100 text-red-800";

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}>
      {score}%
    </span>
  );
}
