
"use client";
import { useState, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";
import {
  fetchJobs,
  fetchJobsAnalytics,
  submitJob,
  cancelJob,
  fetchJobLogs,
  setJobPriority,
  subscribeToJobEvents,
  unsubscribeFromJobEvents,
  validateJobInput,
  Job as JobType,
  JobAnalytics
} from "./api";

// Additive: Import AI Model Registry API for job integration
import { fetchModels, AIModel } from "../ai_models/api";

const Bar = dynamic(() => import("react-chartjs-2").then(mod => mod.Bar), { ssr: false });

// --- Advanced Job Submission Form ---
// Additive: Enhanced JobSubmission with AI Model Registry integration
function JobSubmission({ onSubmit }: { onSubmit: () => void }) {
  const [type, setType] = useState("AI");
  const [input, setInput] = useState("");
  const [user, setUser] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [models, setModels] = useState<AIModel[]>([]);
  const [selectedModel, setSelectedModel] = useState<string>("");

  useEffect(() => {
    if (type === "AI") {
      fetchModels().then(ms => setModels(ms.filter(m => m.downloaded))).catch(() => setModels([]));
    }
  }, [type]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!validateJobInput(type, input)) {
      setError("Invalid input for job type");
      return;
    }
    if (type === "AI" && !selectedModel) {
      setError("Please select an AI model");
      return;
    }
    setLoading(true);
    try {
      // For AI jobs, include model id in job input
      const jobInput = type === "AI" ? JSON.stringify({ model: selectedModel, input }) : input;
      await submitJob({ type, input: jobInput, user });
      setInput("");
      setUser("");
      setSelectedModel("");
      onSubmit();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-6 bg-white dark:bg-neutral-900 p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 shadow">
      <div className="flex gap-2">
        <select value={type} onChange={e => setType(e.target.value)} className="border rounded px-2 py-1">
          <option value="AI">AI</option>
          <option value="compute">Compute</option>
          <option value="storage">Storage</option>
        </select>
        <input value={user} onChange={e => setUser(e.target.value)} className="border rounded px-2 py-1 flex-1" placeholder="User (optional)" />
      </div>
      {type === "AI" && (
        <select value={selectedModel} onChange={e => setSelectedModel(e.target.value)} className="border rounded px-2 py-1">
          <option value="">Select AI Model</option>
          {models.map(m => (
            <option key={m.id} value={m.id}>{m.name} ({m.type})</option>
          ))}
        </select>
      )}
      <textarea value={input} onChange={e => setInput(e.target.value)} className="border rounded px-2 py-1" placeholder="Job input (prompt, data, or resource URI)" rows={2} />
      {error && <div className="text-red-600 text-xs">{error}</div>}
      <button type="submit" className="px-4 py-2 rounded bg-blue-600 text-white self-end" disabled={loading}>{loading ? "Submitting..." : "Submit Job"}</button>
    </form>
  );
}

function JobCard({ job, onCancel, onPriority }: { job: JobType, onCancel: (id: string) => void, onPriority: (id: string, priority: number) => void }) {
  const [showLogs, setShowLogs] = useState(false);
  const [logs, setLogs] = useState<string[]|null>(null);
  const [logsLoading, setLogsLoading] = useState(false);
  const [priority, setPriority] = useState(1);
  const [priorityLoading, setPriorityLoading] = useState(false);
  const [cancelLoading, setCancelLoading] = useState(false);
  const [error, setError] = useState<string|null>(null);

  const handleShowLogs = async () => {
    setShowLogs(v => !v);
    if (!logs && !logsLoading && !showLogs) {
      setLogsLoading(true);
      try {
        const l = await fetchJobLogs(job.id);
        setLogs(l);
      } catch (e) {
        setError((e as Error).message);
      } finally {
        setLogsLoading(false);
      }
    }
  };

  const handleCancel = async () => {
    setCancelLoading(true);
    setError(null);
    try {
      await onCancel(job.id);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setCancelLoading(false);
    }
  };

  const handlePriority = async () => {
    setPriorityLoading(true);
    setError(null);
    try {
      await onPriority(job.id, priority);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setPriorityLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-md p-6 border border-neutral-200 dark:border-neutral-800 flex flex-col gap-2 min-w-[220px] max-w-[340px]">
      <div className="flex items-center gap-2 mb-2 text-lg font-semibold text-neutral-700 dark:text-neutral-200">
        <span className={`w-3 h-3 rounded-full ${job.status === 'completed' ? 'bg-green-500' : job.status === 'pending' ? 'bg-yellow-500' : job.status === 'failed' ? 'bg-red-500' : 'bg-blue-500'}`}></span>
        Job #{job.id}
      </div>
      <div className="text-sm text-neutral-600 dark:text-neutral-300">{job.type}</div>
      <div className="flex gap-4 mt-2">
        <div className="flex flex-col text-xs">
          <span className="font-semibold">Node</span>
          <span>{job.node}</span>
        </div>
        <div className="flex flex-col text-xs">
          <span className="font-semibold">Reward</span>
          <span>{job.reward} GAAIUS MEGACHAIN</span>
        </div>
        <div className="flex flex-col text-xs">
          <span className="font-semibold">Time</span>
          <span>{job.time} min</span>
        </div>
      </div>
      {job.submitted && (
        <div className="text-xs text-neutral-500 mt-1">Submitted: {new Date(job.submitted).toLocaleString()}</div>
      )}
      {job.logs && job.logs.length > 0 && (
        <button className="text-xs text-blue-600 dark:text-blue-400 mt-1 underline" onClick={handleShowLogs}>{showLogs ? "Hide Logs" : "Show Logs"}</button>
      )}
      {showLogs && (
        <div className="bg-neutral-100 dark:bg-neutral-800 rounded p-2 text-xs mt-1 max-h-32 overflow-auto">
          {logsLoading ? <div>Loading logs...</div> : logs ? logs.map((log, i) => <div key={i}>{log}</div>) : <div>No logs</div>}
        </div>
      )}
      <div className="flex gap-2 mt-2">
        <button className="px-2 py-1 rounded bg-red-600 text-white text-xs" onClick={handleCancel} disabled={cancelLoading || job.status !== 'pending'}>{cancelLoading ? "Cancelling..." : "Cancel"}</button>
        <input type="number" min={1} max={10} value={priority} onChange={e => setPriority(Number(e.target.value))} className="border rounded px-1 py-0.5 w-12 text-xs" />
        <button className="px-2 py-1 rounded bg-blue-600 text-white text-xs" onClick={handlePriority} disabled={priorityLoading}>Set Priority</button>
      </div>
      {error && <div className="text-xs text-red-600 mt-1">{error}</div>}
    </div>
  );
}

function JobList({ jobs, onCancel, onPriority }: { jobs: JobType[], onCancel: (id: string) => void, onPriority: (id: string, priority: number) => void }) {
  // Advanced: Filtering, sorting, pagination
  const [filter, setFilter] = useState<string>("");
  const [sort, setSort] = useState<"reward"|"time"|"status">("reward");
  const [page, setPage] = useState<number>(1);
  const pageSize = 8;
  const filtered = useMemo(() => jobs.filter(j => j.id.toString().includes(filter) || j.status.includes(filter)), [jobs, filter]);
  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      if (sort === "status") {
        return b.status.localeCompare(a.status);
      } else if (sort === "reward") {
        // reward is a string or number, ensure number
        const aReward = typeof a.reward === "number" ? a.reward : parseFloat(a.reward);
        const bReward = typeof b.reward === "number" ? b.reward : parseFloat(b.reward);
        return bReward - aReward;
      } else if (sort === "time") {
        const aTime = typeof a.time === "number" ? a.time : parseFloat(a.time);
        const bTime = typeof b.time === "number" ? b.time : parseFloat(b.time);
        return bTime - aTime;
      }
      return 0;
    });
  }, [filtered, sort]);
  const paged = useMemo(() => sorted.slice((page-1)*pageSize, page*pageSize), [sorted, page]);
  const totalPages = Math.ceil(sorted.length / pageSize);
  return (
    <div className="w-full">
      <div className="flex gap-2 mb-2">
        <input className="border rounded px-2 py-1" placeholder="Filter by ID or status" value={filter} onChange={e => setFilter(e.target.value)} />
        <select className="border rounded px-2 py-1" value={sort} onChange={e => setSort(e.target.value as "reward"|"time"|"status")}> 
          <option value="reward">Reward</option>
          <option value="time">Time</option>
          <option value="status">Status</option>
        </select>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {paged.map((job, i) => <JobCard key={i} job={job} onCancel={onCancel} onPriority={onPriority} />)}
      </div>
      <div className="flex gap-2 mt-4">
        <button disabled={page===1} onClick={()=>setPage(p=>p-1)} className="px-3 py-1 rounded border disabled:opacity-50">Prev</button>
        <span>Page {page} of {totalPages}</span>
        <button disabled={page===totalPages} onClick={()=>setPage(p=>p+1)} className="px-3 py-1 rounded border disabled:opacity-50">Next</button>
      </div>
    </div>
  );
}

export default function JobsPage() {
  const [jobs, setJobs] = useState<JobType[]>([]);
  const [analytics, setAnalytics] = useState<JobAnalytics|null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string|null>(null);
  const [eventSub, setEventSub] = useState<(() => void) | null>(null);

  // Advanced: Real-time job updates
  useEffect(() => {
    setLoading(true);
    setError(null);
    let mounted = true;
    Promise.all([
      fetchJobs(),
      fetchJobsAnalytics()
    ]).then(([jobs, analytics]) => {
      if (!mounted) return;
      setJobs(jobs);
      setAnalytics(analytics);
      setLoading(false);
    }).catch(e => {
      if (!mounted) return;
      console.error("Error loading jobs data:", e);
      setError("Failed to load jobs data");
      setLoading(false);
    });
    const interval = setInterval(() => {
      fetchJobs().then(setJobs).catch(()=>{});
    }, 10000);
    // Real-time event subscription
    const handler = (job: JobType) => {
      setJobs(prev => {
        const idx = prev.findIndex(j => j.id === job.id);
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = job;
          return next;
        }
        return [job, ...prev];
      });
    };
    subscribeToJobEvents(handler);
    setEventSub(() => () => unsubscribeFromJobEvents(handler));
    return () => {
      mounted = false;
      clearInterval(interval);
      if (eventSub) eventSub();
      else unsubscribeFromJobEvents(handler);
    };
  }, []);

  const handleCancel = async (id: string) => {
    await cancelJob(id);
    setJobs(jobs => jobs.map(j => j.id === id ? { ...j, status: "cancelled" } : j));
  };
  const handlePriority = async (id: string, priority: number) => {
    await setJobPriority(id, priority);
  };

  const jobsBarData = useMemo(() => analytics ? {
    labels: analytics.labels,
    datasets: [
      {
        label: "Jobs Completed",
        data: analytics.completed,
        backgroundColor: "#6366f1",
        borderRadius: 8
      },
      {
        label: "Jobs Pending",
        data: analytics.pending,
        backgroundColor: "#f59e42",
        borderRadius: 8
      },
      {
        label: "Jobs Failed",
        data: analytics.failed,
        backgroundColor: "#ef4444",
        borderRadius: 8
      }
    ]
  } : undefined, [analytics]);

  return (
    <div className="min-h-screen w-full flex flex-col gap-8 p-6 sm:p-10 bg-neutral-50 dark:bg-neutral-950">
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">Job Marketplace</h1>
      <JobSubmission onSubmit={() => fetchJobs().then(setJobs)} />
      {loading ? <div className="text-lg">Loading jobs...</div> : error ? <div className="text-red-600">{error}</div> : <JobList jobs={jobs} onCancel={handleCancel} onPriority={handlePriority} />}
      <section className="w-full bg-white dark:bg-neutral-900 rounded-xl shadow-md p-6 border border-neutral-200 dark:border-neutral-800 mt-8">
        <div className="text-lg font-semibold mb-4 text-neutral-700 dark:text-neutral-200">Jobs Analytics (Last 7 Days)</div>
        <div className="h-64">
          {jobsBarData ? <Bar data={jobsBarData} options={{
            responsive: true,
            plugins: { legend: { position: "bottom" } },
            scales: { x: { grid: { color: "#e5e7eb" } }, y: { grid: { color: "#e5e7eb" } } }
          }} /> : <div className="text-neutral-500">No analytics data</div>}
        </div>
      </section>
    </div>
  );
}
