// --- Raw backend miner type for robust mapping ---
type RawMiner = {
  id: string;
  status?: string;
  location?: string;
  geo?: string;
  cpu?: number;
  memory?: number;
  metrics?: { cpu?: number; memory?: number };
  jobs?: unknown[];
  assignedJob?: string;
  lastActive: string;
  ip?: string;
  os?: string;
  version?: string;
  health?: string;
};
// Robust API client for node data

import axios, { AxiosError } from "axios";

// --- Types ---
export interface Node {
  id: string;
  status: "active" | "offline" | "maintenance" | "retired";
  location: string;
  cpu: number;
  memory: number;
  jobs: number;
  lastActive: string;
  assignedJob?: string;
  ip?: string;
  os?: string;
  version?: string;
  health?: string;
}

export interface NodeAnalytics {
  labels: string[];
  active: number[];
  offline: number[];
  avgCpu: number[];
  avgMemory: number[];
}

// --- Advanced error handling ---
function handleApiError(e: unknown, context: string): never {
  if (axios.isAxiosError(e)) {
    const err = e as AxiosError;
    throw new Error(`${context}: ${err.message} (${err.response?.status})`);
  }
  throw new Error(`${context}: ${String(e)}`);
}

// --- Fetch all nodes with robust mapping and extensibility ---
export async function fetchNodes(): Promise<Node[]> {
  try {
    const res = await axios.get("/api/storage/miners");
    if (!res.data.miners || !Array.isArray(res.data.miners)) throw new Error("Malformed miners data");
    return res.data.miners.map((m: RawMiner) => ({
      id: m.id,
      status: (m.status as Node["status"]) || "active",
      location: m.location || m.geo || "Unknown",
      cpu: typeof m.cpu === "number" ? m.cpu : (m.metrics?.cpu || 0),
      memory: typeof m.memory === "number" ? m.memory : (m.metrics?.memory || 0),
      jobs: Array.isArray(m.jobs) ? m.jobs.length : (m.assignedJob ? 1 : 0),
      lastActive: m.lastActive,
      assignedJob: m.assignedJob,
      ip: m.ip,
      os: m.os,
      version: m.version,
      health: m.health
    }));
  } catch (e) {
    handleApiError(e, "Failed to fetch nodes");
  }
}

// --- Fetch analytics with advanced metrics ---
export async function fetchNodeAnalytics(): Promise<NodeAnalytics> {
  try {
    const res = await axios.get("/api/storage/miners/analytics");
    if (!res.data || !res.data.labels) throw new Error("Malformed analytics data");
    return {
      labels: res.data.labels,
      active: res.data.active,
      offline: res.data.offline,
      avgCpu: res.data.avgCpu,
      avgMemory: res.data.avgMemory
    };
  } catch (e) {
    console.error("Error fetching node analytics:", e);
    // Fallback to mock analytics if backend is not ready
    return {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      active: [10, 11, 12, 12, 11, 12, 12],
      offline: [1, 0, 1, 2, 1, 0, 1],
      avgCpu: [45, 48, 50, 47, 49, 51, 46],
      avgMemory: [60, 62, 61, 63, 64, 62, 60]
    };
  }
}

// --- Register a new node ---
export async function registerNode(payload: {
  location: string;
  ip: string;
  os: string;
  version: string;
}): Promise<Node> {
  try {
    const res = await axios.post("/api/storage/miners", payload);
    if (!res.data || !res.data.node) throw new Error("Malformed node registration response");
    return res.data.node;
  } catch (e) {
    handleApiError(e, "Failed to register node");
  }
}

// --- Node health check ---
export async function fetchNodeHealth(nodeId: string): Promise<{ health: string; details: string }> {
  try {
    const res = await axios.get(`/api/storage/miners/${nodeId}/health`);
    if (!res.data || !res.data.health) throw new Error("Malformed health data");
    return res.data;
  } catch (e) {
    handleApiError(e, `Failed to fetch health for node ${nodeId}`);
  }
}

// --- Node event subscription (for real-time updates) ---
type NodeEventHandler = (node: Node) => void;
const nodeEventHandlers: NodeEventHandler[] = [];
export function subscribeToNodeEvents(handler: NodeEventHandler) {
  nodeEventHandlers.push(handler);
}
export function unsubscribeFromNodeEvents(handler: NodeEventHandler) {
  const idx = nodeEventHandlers.indexOf(handler);
  if (idx >= 0) nodeEventHandlers.splice(idx, 1);
}
// Simulate event dispatch (to be replaced with real WebSocket or SSE)
export function dispatchNodeEvent(node: Node) {
  for (const handler of nodeEventHandlers) handler(node);
}

// --- Utility: Validate node registration input ---
export function validateNodeInput(location: string, ip: string, os: string, version: string): boolean {
  if (!location || !ip || !os || !version) return false;
  // Add advanced validation logic (e.g., IP format, OS/version checks)
  if (!/^\d+\.\d+\.\d+\.\d+$/.test(ip)) return false;
  return true;
}
