// Robust API client for governance data

import axios from "axios";
import type { Job } from "../jobs/api";

export interface Proposal {
  id: string;
  status: string;
  title: string;
  votesFor: number;
  votesAgainst: number;
  quorum: string;
}

export async function fetchProposals(): Promise<Proposal[]> {
  // TODO: Replace with real backend endpoint when available
  // For now, simulate with jobs as proposals
  const res = await axios.get("/api/storage/jobs");
  return res.data.jobs.slice(0, 8).map((j: Partial<Job> & { command?: string; jobType?: string }, i: number) => ({
    id: j.id,
    status: i % 3 === 0 ? "passed" : i % 2 === 0 ? "active" : "pending",
    title: j.command || j.jobType || "Protocol Proposal",
    votesFor: Math.floor(Math.random() * 1000),
    votesAgainst: Math.floor(Math.random() * 500),
    quorum: (Math.random() * 100).toFixed(1)
  }));
}

export async function fetchProposalPie(): Promise<{ labels: string[]; data: number[] }> {
  // Simulate fetching proposal status distribution from backend
  // TODO: Replace with real API endpoint if available
  return {
    labels: ["Passed", "Active", "Pending"],
    data: [3, 3, 2]
  };
}
