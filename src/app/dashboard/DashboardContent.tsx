"use client";

import Link from "next/link";
import { api } from "~/trpc/react";
import { RiskIndicator, StatCard, Button } from "~/app/_components/ui";

export function DashboardContent() {
  const { data: profile } = api.user.getProfile.useQuery();
  const { data: stats } = api.healthRecord.getStats.useQuery();
  const { data: latestAnalysis } = api.riskAnalysis.getLatest.useQuery();

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-white rounded-xl shadow p-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome back, {profile?.name ?? "User"}!
        </h1>
        <p className="mt-1 text-gray-600">
          Here&apos;s an overview of your health metrics and risk assessment.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="Health Records"
          value={stats?.totalRecords ?? 0}
          subtitle="Total entries"
          icon={
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          }
        />
        <StatCard
          title="Last Analysis"
          value={latestAnalysis ? new Date(latestAnalysis.analysisDate).toLocaleDateString() : "None"}
          subtitle="AI risk assessment"
          icon={
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          }
        />
        <StatCard
          title="Overall Risk"
          value={latestAnalysis ? `${latestAnalysis.overallRisk}%` : "N/A"}
          subtitle={latestAnalysis ? (latestAnalysis.overallRisk! < 30 ? "Low risk" : latestAnalysis.overallRisk! < 60 ? "Moderate" : "High risk") : "No data"}
          icon={
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          }
        />
      </div>

      {/* Risk Assessment & Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Risk Scores */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Risk Assessment</h2>
          {latestAnalysis ? (
            <div className="flex justify-around">
              <RiskIndicator score={latestAnalysis.diabetesRisk ?? 0} label="Diabetes Risk" />
              <RiskIndicator score={latestAnalysis.hypertensionRisk ?? 0} label="Hypertension Risk" />
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">No risk assessment yet</p>
              <Link href="/records/new">
                <Button>Add Health Record</Button>
              </Link>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h2>
          <div className="space-y-4">
            <Link href="/records/new" className="block">
              <div className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-cyan-300 hover:bg-cyan-50 transition">
                <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center mr-4">
                  <svg className="w-5 h-5 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-gray-900">Add New Record</p>
                  <p className="text-sm text-gray-500">Log your latest health measurements</p>
                </div>
              </div>
            </Link>
            <Link href="/analysis" className="block">
              <div className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-cyan-300 hover:bg-cyan-50 transition">
                <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center mr-4">
                  <svg className="w-5 h-5 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-gray-900">View Analysis</p>
                  <p className="text-sm text-gray-500">See detailed AI-powered insights</p>
                </div>
              </div>
            </Link>
            <Link href="/records" className="block">
              <div className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-cyan-300 hover:bg-cyan-50 transition">
                <div className="w-10 h-10 bg-cyan-100 rounded-lg flex items-center justify-center mr-4">
                  <svg className="w-5 h-5 text-cyan-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-gray-900">View All Records</p>
                  <p className="text-sm text-gray-500">Browse your health history</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Latest Analysis Summary */}
      {latestAnalysis && (
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Latest Analysis Summary</h2>
          <p className="text-gray-700 mb-4">{latestAnalysis.summary}</p>
          
          {latestAnalysis.warningsList && latestAnalysis.warningsList.length > 0 && latestAnalysis.warningsList[0] && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <h3 className="font-medium text-red-800 mb-2">⚠️ Warnings</h3>
              <ul className="list-disc list-inside text-red-700 text-sm space-y-1">
                {latestAnalysis.warningsList.map((warning, i) => (
                  <li key={i}>{warning}</li>
                ))}
              </ul>
            </div>
          )}

          {latestAnalysis.recommendationsList && latestAnalysis.recommendationsList.length > 0 && (
            <div className="p-4 bg-cyan-50 border border-cyan-200 rounded-lg">
              <h3 className="font-medium text-cyan-800 mb-2">💡 Recommendations</h3>
              <ul className="list-disc list-inside text-cyan-700 text-sm space-y-1">
                {latestAnalysis.recommendationsList.map((rec, i) => (
                  <li key={i}>{rec}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
