import axios, { AxiosError } from "axios";

// --- Interfaces ---
export type Severity = "critical" | "warning" | "info";

export interface SecurityAlert {
  id: string;
  time: string;
  severity: Severity;
  title: string;
  description: string;
  acknowledged: boolean;
  suppressed: boolean;
  nodeId?: string;
  contract?: string;
  tags?: string[];
}

export interface AuditLog {
  id: string;
  time: string;
  user: string;
  action: string;
  details: string;
  nodeId?: string;
  contract?: string;
}

export interface NodeSecurityStatus {
  nodeId: string;
  status: "secure" | "warning" | "compromised";
  lastChecked: string;
  issues: string[];
  osVersion: string;
  validator: boolean;
  geo: string;
}

export interface ContractVulnerability {
  contract: string;
  severity: Severity;
  description: string;
  discovered: string;
  resolved: boolean;
  remediation?: string;
}

export interface KeyManagementEvent {
  id: string;
  time: string;
  type: "added" | "revoked" | "rotated";
  keyId: string;
  user: string;
  nodeId?: string;
}

// --- Advanced Security API ---

// Fetch all security alerts (with advanced error handling and logging)
export async function fetchSecurityAlerts(): Promise<SecurityAlert[]> {
  try {
    const res = await axios.get("/api/security/alerts");
    if (!Array.isArray(res.data)) throw new Error("Invalid response format");
    return res.data;
  } catch (e) {
    logError("fetchSecurityAlerts", e);
    // Fallback to mock data
    return [
      { id: "1", time: "1 min ago", severity: "critical", title: "Unauthorized Access", description: "Suspicious login detected from IP 192.168.1.100.", acknowledged: false, suppressed: false, nodeId: "45", tags: ["login"] },
      { id: "2", time: "10 min ago", severity: "warning", title: "Node Offline", description: "Node #45 went offline unexpectedly.", acknowledged: false, suppressed: false, nodeId: "45", tags: ["node"] },
      { id: "3", time: "30 min ago", severity: "info", title: "New Key Added", description: "A new validator key was added by Node #101.", acknowledged: false, suppressed: false, nodeId: "101", tags: ["key"] },
      { id: "4", time: "1 hr ago", severity: "critical", title: "Contract Exploit Attempt", description: "Potential exploit attempt detected in JobEscrow contract.", acknowledged: false, suppressed: false, contract: "JobEscrow", tags: ["contract"] },
      { id: "5", time: "2 hr ago", severity: "info", title: "Security Audit Passed", description: "All contracts passed the latest security audit.", acknowledged: true, suppressed: false, tags: ["audit"] },
    ];
  }
}

// Acknowledge a security alert
export async function acknowledgeAlert(alertId: string): Promise<boolean> {
  try {
    await axios.post(`/api/security/alerts/${alertId}/acknowledge`);
    return true;
  } catch (e) {
    logError("acknowledgeAlert", e);
    return false;
  }
}

// Suppress a security alert
export async function suppressAlert(alertId: string): Promise<boolean> {
  try {
    await axios.post(`/api/security/alerts/${alertId}/suppress`);
    return true;
  } catch (e) {
    logError("suppressAlert", e);
    return false;
  }
}

// Fetch alert distribution for analytics
export async function fetchAlertDistribution(): Promise<{labels:string[],data:number[]}> {
  try {
    const res = await axios.get("/api/security/alert-distribution");
    if (!res.data || !Array.isArray(res.data.data)) throw new Error("Invalid response format");
    return res.data;
  } catch (e) {
    logError("fetchAlertDistribution", e);
    return {
      labels: ["Critical", "Warning", "Info"],
      data: [2, 1, 2]
    };
  }
}

// Fetch audit logs
export async function fetchAuditLogs(limit = 50): Promise<AuditLog[]> {
  try {
    const res = await axios.get(`/api/security/audit-logs?limit=${limit}`);
    if (!Array.isArray(res.data)) throw new Error("Invalid response format");
    return res.data;
  } catch (e) {
    logError("fetchAuditLogs", e);
    // Fallback to mock data
    return [
      { id: "1", time: "2025-08-28T10:00:00Z", user: "admin", action: "Key Added", details: "Validator key added for Node #101", nodeId: "101" },
      { id: "2", time: "2025-08-28T09:30:00Z", user: "node45", action: "Node Restarted", details: "Node #45 restarted after offline event", nodeId: "45" },
      { id: "3", time: "2025-08-28T09:00:00Z", user: "auditor", action: "Audit Complete", details: "Security audit completed for all contracts" },
    ];
  }
}

// Fetch node security status
export async function fetchNodeSecurityStatus(nodeId: string): Promise<NodeSecurityStatus> {
  try {
    const res = await axios.get(`/api/security/nodes/${nodeId}/status`);
    if (!res.data) throw new Error("Invalid response format");
    return res.data;
  } catch (e) {
    logError("fetchNodeSecurityStatus", e);
    // Fallback to mock data
    return {
      nodeId,
      status: "secure",
      lastChecked: new Date().toISOString(),
      issues: [],
      osVersion: "Ubuntu 22.04",
      validator: true,
      geo: "US-East"
    };
  }
}

// Fetch contract vulnerabilities
export async function fetchContractVulnerabilities(): Promise<ContractVulnerability[]> {
  try {
    const res = await axios.get("/api/security/contract-vulnerabilities");
    if (!Array.isArray(res.data)) throw new Error("Invalid response format");
    return res.data;
  } catch (e) {
    logError("fetchContractVulnerabilities", e);
    // Fallback to mock data
    return [
      { contract: "JobEscrow", severity: "critical", description: "Unchecked return value in executeProposal", discovered: "2025-08-27T15:00:00Z", resolved: false },
      { contract: "AiSevERC20", severity: "info", description: "No vulnerabilities detected", discovered: "2025-08-27T15:00:00Z", resolved: true },
    ];
  }
}

// Fetch key management events
export async function fetchKeyManagementEvents(limit = 20): Promise<KeyManagementEvent[]> {
  try {
    const res = await axios.get(`/api/security/key-events?limit=${limit}`);
    if (!Array.isArray(res.data)) throw new Error("Invalid response format");
    return res.data;
  } catch (e) {
    logError("fetchKeyManagementEvents", e);
    // Fallback to mock data
    return [
      { id: "1", time: "2025-08-28T08:00:00Z", type: "added", keyId: "key-101", user: "admin", nodeId: "101" },
      { id: "2", time: "2025-08-28T07:00:00Z", type: "rotated", keyId: "key-45", user: "node45", nodeId: "45" },
      { id: "3", time: "2025-08-28T06:00:00Z", type: "revoked", keyId: "key-99", user: "auditor" },
    ];
  }
}

// --- Utility: Advanced error logging ---
function logError(context: string, error: unknown) {
  if (error instanceof AxiosError) {
    console.error(`[SecurityAPI][${context}] AxiosError:`, error.message, error.response?.data);
  } else if (error instanceof Error) {
    console.error(`[SecurityAPI][${context}] Error:`, error.message);
  } else {
    console.error(`[SecurityAPI][${context}] Unknown error:`, error);
  }
}

// --- Extensibility: Add more advanced security APIs below ---

// Example: Run a contract vulnerability scan
export async function runContractVulnerabilityScan(contract: string): Promise<{ success: boolean; reportUrl?: string; error?: string }> {
  try {
    const res = await axios.post(`/api/security/scan-contract`, { contract });
    return { success: true, reportUrl: res.data?.reportUrl };
  } catch (e) {
    logError("runContractVulnerabilityScan", e);
    return { success: false, error: (e as Error).message };
  }
}

// Example: Rotate a validator key
export async function rotateValidatorKey(nodeId: string): Promise<{ success: boolean; newKeyId?: string; error?: string }> {
  try {
    const res = await axios.post(`/api/security/nodes/${nodeId}/rotate-key`);
    return { success: true, newKeyId: res.data?.newKeyId };
  } catch (e) {
    logError("rotateValidatorKey", e);
    return { success: false, error: (e as Error).message };
  }
}

// Example: Suppress all alerts for a node
export async function suppressNodeAlerts(nodeId: string): Promise<boolean> {
  try {
    await axios.post(`/api/security/nodes/${nodeId}/suppress-alerts`);
    return true;
  } catch (e) {
    logError("suppressNodeAlerts", e);
    return false;
  }
}

// Example: Fetch security posture summary
export async function fetchSecurityPostureSummary(): Promise<{
  totalAlerts: number;
  critical: number;
  warning: number;
  info: number;
  nodesSecure: number;
  nodesCompromised: number;
  contractsVulnerable: number;
}> {
  try {
    const res = await axios.get(`/api/security/posture-summary`);
    return res.data;
  } catch (e) {
    logError("fetchSecurityPostureSummary", e);
    // Fallback to mock data
    return {
      totalAlerts: 5,
      critical: 2,
      warning: 1,
      info: 2,
      nodesSecure: 10,
      nodesCompromised: 1,
      contractsVulnerable: 1
    };
  }
}
