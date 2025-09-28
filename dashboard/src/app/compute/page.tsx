"use client";
import { useEffect, useState } from "react";

interface Job {
  id: string;
  filename: string;
  command: string;
  status: string;
  submitted: string;
  logs: string[];
  jobType?: string;
  assignedMiner?: string;
}

export default function ComputePage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch("/api/storage/jobs")
      .then(res => res.json())
      .then(data => setJobs(data.jobs || []))
      .catch(e => {
        console.error("Error loading compute jobs:", e);
        setError("Failed to load compute jobs");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-cyan-400">Compute Marketplace</h1>
      {loading && <div className="text-gray-400">Loading compute jobs...</div>}
      {error && <div className="text-red-500">{error}</div>}
      {!loading && !error && jobs.length === 0 && <div className="text-gray-400">No compute jobs available.</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {jobs.map((job) => (
          <div key={job.id} className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-6 flex flex-col gap-2">
            <div className="text-lg font-semibold text-white">Job: {job.id}</div>
            <div className="text-gray-400 text-sm">Type: {job.jobType || "N/A"}</div>
            <div className="text-gray-300 text-xs">Status: {job.status}</div>
            <div className="text-gray-300 text-xs">Submitted: {new Date(job.submitted).toLocaleString()}</div>
            <div className="text-gray-300 text-xs">Assigned Miner: {job.assignedMiner || "Unassigned"}</div>
            <button
              className={`mt-2 px-4 py-2 rounded-xl ${job.status === "queued" ? "bg-blue-600" : "bg-gray-700 cursor-not-allowed"} text-white`}
              disabled={job.status !== "queued"}
            >
              {job.status === "queued" ? "Start Job" : job.status.charAt(0).toUpperCase() + job.status.slice(1)}
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
