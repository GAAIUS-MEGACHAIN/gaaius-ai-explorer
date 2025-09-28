"use client";
import TpsDashboard from "./components/TpsDashboard";
import RewardsDashboard from "./components/RewardsDashboard";
import JobStatsDashboard from "./components/JobStatsDashboard";
import GovernanceDashboard from "./components/GovernanceDashboard";
import ComplianceDashboard from "./components/ComplianceDashboard";

export default function MonitoringPage() {
  return (
    <div className="min-h-screen w-full flex flex-col gap-8 p-6 sm:p-10 bg-neutral-50 dark:bg-neutral-950">
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">Monitoring Dashboards</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <TpsDashboard />
        <RewardsDashboard />
        <JobStatsDashboard />
        <GovernanceDashboard />
        <ComplianceDashboard />
      </div>
    </div>
  );
}
