// Robust API client for consensus data

import axios from "axios";
import type { Job } from "../jobs/api";

export interface ConsensusEvent {
  time: string;
  type: string;
  description: string;
}

export async function fetchConsensusEvents(): Promise<ConsensusEvent[]> {
  // TODO: Replace with real backend endpoint when available
  // For now, simulate with jobs as consensus events
  const res = await axios.get("/api/storage/jobs");
  return res.data.jobs.slice(0, 10).map((j: Partial<Job> & { assignedMiner?: string }) => ({
    time: j.submitted || new Date().toISOString(),
    type: j.status === "completed" ? "finalized" : "proposed",
    description: `Job ${j.id} ${j.status} by Node ${j.assignedMiner || "N/A"}`
  }));
}

export async function fetchConsensusAnalytics(): Promise<{ labels: string[]; finalized: number[] }> {
  // Simulate fetching consensus analytics from backend
  // TODO: Replace with real API endpoint if available
  return {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    finalized: [120, 130, 140, 150, 160, 170, 180]
  };
}
