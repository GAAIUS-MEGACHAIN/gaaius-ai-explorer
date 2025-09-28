"use client";
// --- Types ---
type PostureSummary = {
  totalAlerts: number;
  critical: number;
  warning: number;
  info: number;
  nodesSecure: number;
  nodesCompromised: number;
  contractsVulnerable: number;
};

import { useState, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";
import {
  fetchSecurityAlerts,
  fetchAlertDistribution,
  acknowledgeAlert,
  suppressAlert,
  fetchAuditLogs,
  fetchNodeSecurityStatus,
  fetchContractVulnerabilities,
  fetchKeyManagementEvents,
  fetchSecurityPostureSummary,
  runContractVulnerabilityScan,
  rotateValidatorKey,
  suppressNodeAlerts,
  SecurityAlert as SecurityAlertType,
  AuditLog,
  NodeSecurityStatus,
  ContractVulnerability,
  KeyManagementEvent
} from "./api";

const Bar = dynamic(() => import("react-chartjs-2").then(mod => mod.Bar), { ssr: false });

function SecurityAlert({ alert, onAcknowledge, onSuppress }: { alert: SecurityAlertType, onAcknowledge: (id: string) => void, onSuppress: (id: string) => void }) {
  return (
    <div className="flex flex-col gap-1 p-4 bg-white dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-800 shadow-sm">
      <div className="flex items-center gap-2 text-base font-semibold text-neutral-700 dark:text-neutral-200">
        <span className={`w-2 h-2 rounded-full ${alert.severity === 'critical' ? 'bg-red-500' : alert.severity === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'}`}></span>
        {alert.title}
        {alert.acknowledged && <span className="ml-2 text-xs text-green-600">(acknowledged)</span>}
        {alert.suppressed && <span className="ml-2 text-xs text-gray-400">(suppressed)</span>}
      </div>
      <div className="text-xs text-neutral-500 dark:text-neutral-400">{alert.time}</div>
      <div className="text-sm text-neutral-800 dark:text-neutral-100">{alert.description}</div>
      <div className="flex gap-2 mt-2">
        {!alert.acknowledged && <button className="px-2 py-1 rounded bg-green-600 text-white text-xs" onClick={() => onAcknowledge(alert.id)}>Acknowledge</button>}
        {!alert.suppressed && <button className="px-2 py-1 rounded bg-gray-600 text-white text-xs" onClick={() => onSuppress(alert.id)}>Suppress</button>}
      </div>
  {alert.nodeId && <div className="text-xs text-blue-600 mt-1">MEGA NODE: {alert.nodeId}</div>}
      {alert.contract && <div className="text-xs text-purple-600 mt-1">Contract: {alert.contract}</div>}
      {alert.tags && alert.tags.length > 0 && <div className="text-xs text-neutral-400 mt-1">Tags: {alert.tags.join(", ")}</div>}
    </div>
  );
}

function SecurityFeed({ alerts, onAcknowledge, onSuppress }: { alerts: SecurityAlertType[], onAcknowledge: (id: string) => void, onSuppress: (id: string) => void }) {
  // Advanced: Filtering, sorting, pagination
  const [filter, setFilter] = useState<string>("");
  const [sort, setSort] = useState<"severity"|"time">("severity");
  const [page, setPage] = useState<number>(1);
  const pageSize = 4;
  const filtered = useMemo(() => alerts.filter(a => a.title.toLowerCase().includes(filter.toLowerCase()) || a.severity.includes(filter) || a.description.toLowerCase().includes(filter.toLowerCase())), [alerts, filter]);
  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      if (sort === "severity") {
        const sevOrder = { critical: 3, warning: 2, info: 1 };
        return sevOrder[b.severity] - sevOrder[a.severity];
      } else {
        return b.time.localeCompare(a.time);
      }
    });
  }, [filtered, sort]);
  const paged = useMemo(() => sorted.slice((page-1)*pageSize, page*pageSize), [sorted, page]);
  const totalPages = Math.ceil(sorted.length / pageSize);
  return (
    <div className="w-full max-w-xl">
      <div className="flex gap-2 mb-2">
        <input className="border rounded px-2 py-1" placeholder="Filter by title, severity, or description" value={filter} onChange={e => setFilter(e.target.value)} />
        <select className="border rounded px-2 py-1" value={sort} onChange={e => setSort(e.target.value as "severity"|"time")}> 
          <option value="severity">Severity</option>
          <option value="time">Time</option>
        </select>
      </div>
      <div className="flex flex-col gap-3 w-full">
        {paged.map((alert, i) => <SecurityAlert key={i} alert={alert} onAcknowledge={onAcknowledge} onSuppress={onSuppress} />)}
      </div>
      <div className="flex gap-2 mt-4">
        <button disabled={page===1} onClick={()=>setPage(p=>p-1)} className="px-3 py-1 rounded border disabled:opacity-50">Prev</button>
        <span>Page {page} of {totalPages}</span>
        <button disabled={page===totalPages} onClick={()=>setPage(p=>p+1)} className="px-3 py-1 rounded border disabled:opacity-50">Next</button>
      </div>
    </div>
  );
}

export default function SecurityPage() {
  // --- State ---
  const [alerts, setAlerts] = useState<SecurityAlertType[]>([]);
  const [bar, setBar] = useState<{labels:string[],data:number[]}|null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string|null>(null);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [auditLoading, setAuditLoading] = useState(false);
  const [auditOpen, setAuditOpen] = useState(false);
  const [nodeStatus, setNodeStatus] = useState<NodeSecurityStatus|null>(null);
  const [nodeIdInput, setNodeIdInput] = useState("");
  const [nodeLoading, setNodeLoading] = useState(false);
  const [contractVulns, setContractVulns] = useState<ContractVulnerability[]>([]);
  const [vulnLoading, setVulnLoading] = useState(false);
  const [keyEvents, setKeyEvents] = useState<KeyManagementEvent[]>([]);
  const [keyLoading, setKeyLoading] = useState(false);
  const [posture, setPosture] = useState<PostureSummary|null>(null);
  const [postureLoading, setPostureLoading] = useState(false);
  const [scanContract, setScanContract] = useState("");
  const [scanResult, setScanResult] = useState<string|null>(null);
  const [scanLoading, setScanLoading] = useState(false);
  const [rotateNode, setRotateNode] = useState("");
  const [rotateResult, setRotateResult] = useState<string|null>(null);
  const [suppressingNodes, setSuppressingNodes] = useState(false);
  const [suppressAllResult, setSuppressAllResult] = useState<string|null>(null);
  // Suppress all node alerts
  const handleSuppressAllNodeAlerts = async () => {
    setSuppressingNodes(true);
    setSuppressAllResult(null);
    try {
      // Get all unique nodeIds from alerts
      const nodeIds = Array.from(new Set(alerts.filter(a => a.nodeId && !a.suppressed).map(a => a.nodeId)));
      await Promise.all(nodeIds.map(nodeId => suppressNodeAlerts(nodeId!)));
      setAlerts(alerts => alerts.map(a => a.nodeId ? { ...a, suppressed: true } : a));
      setSuppressAllResult("All node alerts suppressed.");
    } catch (e) {
      setSuppressAllResult("Failed to suppress node alerts.");
      if (typeof window !== "undefined") console.error("Suppress all node alerts error:", e);
    } finally {
      setSuppressingNodes(false);
    }
  };
  const [rotateLoading, setRotateLoading] = useState(false);

  // --- Effects ---
  useEffect(() => {
    setLoading(true);
    setPostureLoading(true);
    setError(null);
    Promise.all([
      fetchSecurityAlerts(),
      fetchAlertDistribution(),
      fetchSecurityPostureSummary()
    ]).then(([alerts, bar, posture]) => {
      setAlerts(alerts);
      setBar(bar);
      setPosture(posture);
      setLoading(false);
      setPostureLoading(false);
    }).catch(e => {
      setError("Failed to load security data: " + (e?.message || e));
      setLoading(false);
      setPostureLoading(false);
      if (typeof window !== "undefined") console.error("SecurityPage load error:", e);
    });
    const interval = setInterval(() => {
      fetchSecurityAlerts().then(setAlerts).catch(e => {
        if (typeof window !== "undefined") console.error("Interval fetchSecurityAlerts error:", e);
      });
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  // --- Handlers ---
  const handleAcknowledge = async (id: string) => {
    await acknowledgeAlert(id);
    setAlerts(alerts => alerts.map(a => a.id === id ? { ...a, acknowledged: true } : a));
  };
  const handleSuppress = async (id: string) => {
    await suppressAlert(id);
    setAlerts(alerts => alerts.map(a => a.id === id ? { ...a, suppressed: true } : a));
  };
  const handleAuditLogs = async () => {
    setAuditLoading(true);
    setAuditOpen(true);
    try {
      const logs = await fetchAuditLogs();
      setAuditLogs(logs);
    } finally {
      setAuditLoading(false);
    }
  };
  const handleNodeStatus = async () => {
    setNodeLoading(true);
    try {
      const status = await fetchNodeSecurityStatus(nodeIdInput);
      setNodeStatus(status);
    } finally {
      setNodeLoading(false);
    }
  };
  const handleContractVulns = async () => {
    setVulnLoading(true);
    try {
      const vulns = await fetchContractVulnerabilities();
      setContractVulns(vulns);
    } finally {
      setVulnLoading(false);
    }
  };
  const handleKeyEvents = async () => {
    setKeyLoading(true);
    try {
      const events = await fetchKeyManagementEvents();
      setKeyEvents(events);
    } finally {
      setKeyLoading(false);
    }
  };
  const handleScanContract = async () => {
    setScanLoading(true);
    setScanResult(null);
    try {
      const res = await runContractVulnerabilityScan(scanContract);
      setScanResult(res.success ? `Scan complete. Report: ${res.reportUrl}` : `Scan failed: ${res.error}`);
    } finally {
      setScanLoading(false);
    }
  };
  const handleRotateKey = async () => {
    setRotateLoading(true);
    setRotateResult(null);
    try {
      const res = await rotateValidatorKey(rotateNode);
      setRotateResult(res.success ? `Key rotated. New Key ID: ${res.newKeyId}` : `Rotation failed: ${res.error}`);
    } finally {
      setRotateLoading(false);
    }
  };

  const securityBarData = useMemo(() => bar ? {
    labels: bar.labels,
    datasets: [
      {
        label: "Alerts",
        data: bar.data,
        backgroundColor: ["#ef4444", "#f59e42", "#6366f1"],
        borderRadius: 8
      }
    ]
  } : undefined, [bar]);

  // --- UI ---
  return (
    <div className="min-h-screen w-full flex flex-col gap-8 p-6 sm:p-10 bg-neutral-50 dark:bg-neutral-950">
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">Security Center</h1>
      {loading ? <div className="text-lg">Loading security alerts...</div> : error ? <div className="text-red-600">{error}</div> : <SecurityFeed alerts={alerts} onAcknowledge={handleAcknowledge} onSuppress={handleSuppress} />}
      <section className="w-full bg-white dark:bg-neutral-900 rounded-xl shadow-md p-6 border border-neutral-200 dark:border-neutral-800 mt-8">
        <div className="text-lg font-semibold mb-4 text-neutral-700 dark:text-neutral-200">Alert Distribution</div>
        <div className="h-64">
          {securityBarData ? <Bar data={securityBarData} options={{
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { x: { grid: { color: "#e5e7eb" } }, y: { grid: { color: "#e5e7eb" } } }
          }} /> : <div className="text-neutral-500">No distribution data</div>}
        </div>
      </section>
      {/* --- Advanced Security Features --- */}
      <section className="w-full bg-white dark:bg-neutral-900 rounded-xl shadow-md p-6 border border-neutral-200 dark:border-neutral-800 mt-8 flex flex-col gap-6">
        <div className="flex flex-wrap gap-4">
          <button className="px-4 py-2 rounded bg-blue-600 text-white" onClick={handleAuditLogs}>View Audit Logs</button>
          <button className="px-4 py-2 rounded bg-purple-600 text-white" onClick={handleContractVulns}>View Contract Vulnerabilities</button>
          <button className="px-4 py-2 rounded bg-green-600 text-white" onClick={handleKeyEvents}>View Key Management Events</button>
          <button className="px-4 py-2 rounded bg-red-600 text-white" onClick={handleSuppressAllNodeAlerts} disabled={suppressingNodes}>{suppressingNodes ? 'Suppressing...' : 'Suppress All Node Alerts'}</button>
        </div>
        {suppressAllResult && <div className="text-xs text-blue-600 mt-1">{suppressAllResult}</div>}
        {auditOpen && (
          <div className="bg-neutral-100 dark:bg-neutral-800 rounded p-4 mt-2 max-h-64 overflow-auto">
            <div className="font-semibold mb-2">Audit Logs</div>
            {auditLoading ? <div>Loading...</div> : auditLogs.length === 0 ? <div>No logs</div> : (
              <table className="w-full text-xs">
                <thead><tr><th>Time</th><th>User</th><th>Action</th><th>Details</th></tr></thead>
                <tbody>{auditLogs.map(log => <tr key={log.id}><td>{log.time}</td><td>{log.user}</td><td>{log.action}</td><td>{log.details}</td></tr>)}</tbody>
              </table>
            )}
            <button className="mt-2 px-2 py-1 rounded bg-gray-600 text-white text-xs" onClick={()=>setAuditOpen(false)}>Close</button>
          </div>
        )}
        <div className="flex gap-2 items-end">
          <input className="border rounded px-2 py-1" placeholder="Node ID" value={nodeIdInput} onChange={e=>setNodeIdInput(e.target.value)} />
          <button className="px-3 py-1 rounded bg-blue-600 text-white" onClick={handleNodeStatus}>Check Node Security</button>
        </div>
        {nodeLoading ? <div>Loading node status...</div> : nodeStatus && (
          <div className="bg-neutral-100 dark:bg-neutral-800 rounded p-4 mt-2 text-xs">
            <div className="font-semibold">Node Security Status</div>
            <div>Node: {nodeStatus.nodeId}</div>
            <div>Status: <span className={nodeStatus.status === 'secure' ? 'text-green-600' : nodeStatus.status === 'warning' ? 'text-yellow-600' : 'text-red-600'}>{nodeStatus.status}</span></div>
            <div>Last Checked: {nodeStatus.lastChecked}</div>
            <div>OS: {nodeStatus.osVersion}</div>
            <div>Validator: {nodeStatus.validator ? 'Yes' : 'No'}</div>
            <div>Geo: {nodeStatus.geo}</div>
            {nodeStatus.issues.length > 0 && <div>Issues: {nodeStatus.issues.join(", ")}</div>}
            <button className="mt-2 px-2 py-1 rounded bg-gray-600 text-white text-xs" onClick={()=>setNodeStatus(null)}>Close</button>
          </div>
        )}
        {vulnLoading ? <div>Loading contract vulnerabilities...</div> : contractVulns.length > 0 && (
          <div className="bg-neutral-100 dark:bg-neutral-800 rounded p-4 mt-2 text-xs">
            <div className="font-semibold mb-2">Contract Vulnerabilities</div>
            <table className="w-full text-xs">
              <thead><tr><th>Contract</th><th>Severity</th><th>Description</th><th>Discovered</th><th>Resolved</th></tr></thead>
              <tbody>{contractVulns.map(v => <tr key={v.contract}><td>{v.contract}</td><td>{v.severity}</td><td>{v.description}</td><td>{v.discovered}</td><td>{v.resolved ? 'Yes' : 'No'}</td></tr>)}</tbody>
            </table>
          </div>
        )}
        {keyLoading ? <div>Loading key management events...</div> : keyEvents.length > 0 && (
          <div className="bg-neutral-100 dark:bg-neutral-800 rounded p-4 mt-2 text-xs">
            <div className="font-semibold mb-2">Key Management Events</div>
            <table className="w-full text-xs">
              <thead><tr><th>Time</th><th>Type</th><th>Key ID</th><th>User</th><th>Node</th></tr></thead>
              <tbody>{keyEvents.map(e => <tr key={e.id}><td>{e.time}</td><td>{e.type}</td><td>{e.keyId}</td><td>{e.user}</td><td>{e.nodeId || '-'}</td></tr>)}</tbody>
            </table>
          </div>
        )}
        <div className="flex gap-2 items-end">
          <input className="border rounded px-2 py-1" placeholder="Contract Name" value={scanContract} onChange={e=>setScanContract(e.target.value)} />
          <button className="px-3 py-1 rounded bg-purple-600 text-white" onClick={handleScanContract} disabled={scanLoading}>{scanLoading ? 'Scanning...' : 'Scan Contract'}</button>
        </div>
        {scanResult && <div className="text-xs text-blue-600 mt-1">{scanResult}</div>}
        <div className="flex gap-2 items-end">
          <input className="border rounded px-2 py-1" placeholder="Node ID" value={rotateNode} onChange={e=>setRotateNode(e.target.value)} />
          <button className="px-3 py-1 rounded bg-green-600 text-white" onClick={handleRotateKey} disabled={rotateLoading}>{rotateLoading ? 'Rotating...' : 'Rotate Validator Key'}</button>
        </div>
        {rotateResult && <div className="text-xs text-green-600 mt-1">{rotateResult}</div>}
        <div className="mt-4">
          <div className="font-semibold mb-2">Security Posture Summary</div>
          {postureLoading ? <div>Loading...</div> : posture && (
            <table className="w-full text-xs">
              <tbody>
                <tr><td>Total Alerts</td><td>{posture.totalAlerts}</td></tr>
                <tr><td>Critical</td><td>{posture.critical}</td></tr>
                <tr><td>Warning</td><td>{posture.warning}</td></tr>
                <tr><td>Info</td><td>{posture.info}</td></tr>
                <tr><td>Nodes Secure</td><td>{posture.nodesSecure}</td></tr>
                <tr><td>Nodes Compromised</td><td>{posture.nodesCompromised}</td></tr>
                <tr><td>Contracts Vulnerable</td><td>{posture.contractsVulnerable}</td></tr>
              </tbody>
            </table>
          )}
        </div>
      </section>
    </div>
  );
}
