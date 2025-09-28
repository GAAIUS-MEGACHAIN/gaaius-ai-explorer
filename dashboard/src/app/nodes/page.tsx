
"use client";
import { useState, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";
import { fetchNodes, fetchNodeAnalytics, Node as NodeType } from "./api";

const Line = dynamic(() => import("react-chartjs-2").then(mod => mod.Line), { ssr: false });

function NodeCard({ node }: { node: NodeType }) {
  return (
    <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-md p-6 border border-neutral-200 dark:border-neutral-800 flex flex-col gap-2 min-w-[220px] max-w-[300px]">
      <div className="flex items-center gap-2 mb-2 text-lg font-semibold text-neutral-700 dark:text-neutral-200">
        <span className={`w-3 h-3 rounded-full ${node.status === 'active' ? 'bg-green-500' : 'bg-red-500'}`}></span>
  MEGA NODE #{node.id}
      </div>
      <div className="text-sm text-neutral-600 dark:text-neutral-300">{node.location}</div>
      <div className="flex gap-4 mt-2">
        <div className="flex flex-col text-xs">
          <span className="font-semibold">CPU</span>
          <span>{node.cpu}%</span>
        </div>
        <div className="flex flex-col text-xs">
          <span className="font-semibold">Memory</span>
          <span>{node.memory}%</span>
        </div>
        <div className="flex flex-col text-xs">
          <span className="font-semibold">Jobs</span>
          <span>{node.jobs}</span>
        </div>
      </div>
      <div className="flex flex-col text-xs mt-2">
        <span className="font-semibold">Last Active</span>
        <span>{new Date(node.lastActive).toLocaleString()}</span>
      </div>
      {node.assignedJob && (
        <div className="text-xs text-blue-600 dark:text-blue-400 mt-1">Assigned Job: {node.assignedJob}</div>
      )}
    </div>
  );
}

function NodeList({ nodes }: { nodes: NodeType[] }) {
  // Advanced: Filtering, sorting, pagination
  const [filter, setFilter] = useState<string>("");
  const [sort, setSort] = useState<"cpu"|"memory"|"jobs"|"status">("cpu");
  const [page, setPage] = useState<number>(1);
  const pageSize = 8;
  const filtered = useMemo(() => nodes.filter(n => n.id.toString().includes(filter) || n.status.includes(filter)), [nodes, filter]);
  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      if (sort === "status") {
        return b.status.localeCompare(a.status);
      } else if (sort === "cpu") {
        return b.cpu - a.cpu;
      } else if (sort === "memory") {
        return b.memory - a.memory;
      } else if (sort === "jobs") {
        return b.jobs - a.jobs;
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
        <select className="border rounded px-2 py-1" value={sort} onChange={e => setSort(e.target.value as "cpu"|"memory"|"jobs"|"status")}> 
          <option value="cpu">CPU</option>
          <option value="memory">Memory</option>
          <option value="jobs">Jobs</option>
          <option value="status">Status</option>
        </select>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {paged.map((node, i) => <NodeCard key={i} node={node} />)}
      </div>
      <div className="flex gap-2 mt-4">
        <button disabled={page===1} onClick={()=>setPage(p=>p-1)} className="px-3 py-1 rounded border disabled:opacity-50">Prev</button>
        <span>Page {page} of {totalPages}</span>
        <button disabled={page===totalPages} onClick={()=>setPage(p=>p+1)} className="px-3 py-1 rounded border disabled:opacity-50">Next</button>
      </div>
    </div>
  );
}


export default function NodesPage() {
  const [nodes, setNodes] = useState<NodeType[]>([]);
  const [analytics, setAnalytics] = useState<{labels:string[],active:number[],offline:number[],avgCpu:number[],avgMemory:number[]}|null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string|null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    Promise.all([
      fetchNodes(),
      fetchNodeAnalytics()
    ]).then(([nodes, analytics]) => {
      setNodes(nodes);
      setAnalytics(analytics);
      setLoading(false);
    }).catch(e => {
      console.error("Error loading nodes data:", e);
      setError("Failed to load nodes data");
      setLoading(false);
    });
    const interval = setInterval(() => {
      fetchNodes().then(setNodes).catch(()=>{});
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const nodeActivityData = useMemo(() => analytics ? {
    labels: analytics.labels,
    datasets: [
      {
        label: "Active Nodes",
        data: analytics.active,
        borderColor: "#10b981",
        backgroundColor: "rgba(16,185,129,0.1)",
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointBackgroundColor: "#10b981"
      },
      {
        label: "Offline Nodes",
        data: analytics.offline,
        borderColor: "#ef4444",
        backgroundColor: "rgba(239,68,68,0.1)",
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointBackgroundColor: "#ef4444"
      }
    ]
  } : undefined, [analytics]);

  return (
    <div className="min-h-screen w-full flex flex-col gap-8 p-6 sm:p-10 bg-neutral-50 dark:bg-neutral-950">
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">Network Nodes</h1>
      {loading ? <div className="text-lg">Loading nodes...</div> : error ? <div className="text-red-600">{error}</div> : <NodeList nodes={nodes} />}
      <section className="w-full bg-white dark:bg-neutral-900 rounded-xl shadow-md p-6 border border-neutral-200 dark:border-neutral-800 mt-8">
        <div className="text-lg font-semibold mb-4 text-neutral-700 dark:text-neutral-200">Node Activity (Last 7 Days)</div>
        <div className="h-64">
          {nodeActivityData ? <Line data={nodeActivityData} options={{
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { x: { grid: { color: "#e5e7eb" } }, y: { grid: { color: "#e5e7eb" } } }
          }} /> : <div className="text-neutral-500">No activity data</div>}
        </div>
      </section>
    </div>
  );
}
