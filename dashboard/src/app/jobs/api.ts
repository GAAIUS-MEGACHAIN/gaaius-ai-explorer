// Robust API client for jobs data

import axios, { AxiosError } from "axios";

// --- Types ---
export interface Job {
  id: string;
  status: "pending" | "running" | "completed" | "failed" | "cancelled";
  type: string;
  node: string;
  reward: string;
  time: number;
  logs?: string[];
  submitted?: string;
  user?: string;
  input?: string;
  output?: string;
  error?: string;
}

export interface JobAnalytics {
  labels: string[];
  completed: number[];
  pending: number[];
  failed: number[];
  avgReward: number[];
  avgTime: number[];
}

// --- Advanced error handling ---
function handleApiError(e: unknown, context: string): never {
  if (axios.isAxiosError(e)) {
    const err = e as AxiosError;
    throw new Error(`${context}: ${err.message} (${err.response?.status})`);
  }
  throw new Error(`${context}: ${String(e)}`);
}

// --- Fetch all jobs with robust mapping and extensibility ---
export async function fetchJobs(): Promise<Job[]> {
  try {
    const res = await axios.get("/api/storage/jobs");
    if (!res.data.jobs || !Array.isArray(res.data.jobs)) throw new Error("Malformed jobs data");
    return res.data.jobs.map((j: Partial<Job> & Record<string, unknown>) => ({
      id: j.id as string,
      status: (j.status as Job["status"]) || "pending",
      type: (j.command as string) || (j.jobType as string) || "Unknown",
      node: (j.assignedMiner as string) || (j.node as string) || "Unassigned",
      reward: typeof j.reward === "number" ? (j.reward as number).toFixed(2) : ((j.reward as string) || "0.00"),
      time: typeof j.time === "number" ? (j.time as number) : ((j.duration as number) || 0),
      logs: j.logs as string[] | undefined,
      submitted: j.submitted as string | undefined,
      user: j.user as string | undefined,
      input: j.input as string | undefined,
      output: j.output as string | undefined,
      error: j.error as string | undefined
    }));
  } catch (e) {
    handleApiError(e, "Failed to fetch jobs");
  }
}

// --- Fetch analytics with advanced metrics ---
export async function fetchJobsAnalytics(): Promise<JobAnalytics> {
  try {
    const res = await axios.get("/api/storage/jobs/analytics");
    if (!res.data || !res.data.labels) throw new Error("Malformed analytics data");
    return {
      labels: res.data.labels,
      completed: res.data.completed,
      pending: res.data.pending,
      failed: res.data.failed,
      avgReward: res.data.avgReward,
      avgTime: res.data.avgTime
    };
  } catch (e) {
    console.error("Error fetching jobs analytics:", e);
    // Fallback to mock analytics if backend is not ready
    return {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      completed: [120, 140, 130, 160, 180, 170, 200],
      pending: [10, 8, 12, 7, 5, 6, 4],
      failed: [2, 1, 3, 0, 1, 2, 1],
      avgReward: [5.2, 5.5, 5.1, 5.7, 6.0, 5.8, 6.2],
      avgTime: [32, 30, 28, 35, 31, 29, 27]
    };
  }
}

// --- Submit a new job (AI/compute/storage) ---
export async function submitJob(payload: {
  type: string;
  input: string;
  user: string;
}): Promise<Job> {
  try {
    const res = await axios.post("/api/storage/jobs", payload);
    if (!res.data || !res.data.job) throw new Error("Malformed job submission response");
    return res.data.job;
  } catch (e) {
    handleApiError(e, "Failed to submit job");
  }
}

// --- Cancel a job ---
export async function cancelJob(jobId: string): Promise<{ success: boolean; message: string }> {
  try {
    const res = await axios.post(`/api/storage/jobs/${jobId}/cancel`);
    return res.data;
  } catch (e) {
    handleApiError(e, `Failed to cancel job ${jobId}`);
  }
}

// --- Fetch job logs (streaming, extensible) ---
export async function fetchJobLogs(jobId: string): Promise<string[]> {
  try {
    const res = await axios.get(`/api/storage/jobs/${jobId}/logs`);
    if (!res.data || !Array.isArray(res.data.logs)) throw new Error("Malformed logs data");
    return res.data.logs;
  } catch (e) {
    handleApiError(e, `Failed to fetch logs for job ${jobId}`);
  }
}

// --- Extensible: Add hooks for future features (job priority, scheduling, etc.) ---
export async function setJobPriority(jobId: string, priority: number): Promise<{ success: boolean }> {
  try {
    const res = await axios.post(`/api/storage/jobs/${jobId}/priority`, { priority });
    return res.data;
  } catch (e) {
    handleApiError(e, `Failed to set priority for job ${jobId}`);
  }
}

// --- Utility: Validate job input (AI/compute/storage) ---
export function validateJobInput(type: string, input: string): boolean {
  if (!type || !input) return false;
  // Add advanced validation logic per job type
  if (type === "AI") {
    return input.length > 10;
  }
  if (type === "storage") {
    return input.startsWith("s3://") || input.startsWith("ipfs://");
  }
  return true;
}

// --- Advanced: Job event subscription (for real-time updates) ---
type JobEventHandler = (job: Job) => void;
const jobEventHandlers: JobEventHandler[] = [];
export function subscribeToJobEvents(handler: JobEventHandler) {
  jobEventHandlers.push(handler);
}
export function unsubscribeFromJobEvents(handler: JobEventHandler) {
  const idx = jobEventHandlers.indexOf(handler);
  if (idx >= 0) jobEventHandlers.splice(idx, 1);
}
// Simulate event dispatch (to be replaced with real WebSocket or SSE)
export function dispatchJobEvent(job: Job) {
  for (const handler of jobEventHandlers) handler(job);
}
