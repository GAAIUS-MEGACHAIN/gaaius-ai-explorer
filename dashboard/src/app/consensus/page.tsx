
"use client";
import { useState, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";
import { fetchConsensusEvents, fetchConsensusAnalytics, ConsensusEvent as ConsensusEventType } from "./api";

const Line = dynamic(() => import("react-chartjs-2").then(mod => mod.Line), { ssr: false });

function ConsensusEventCard({ event }: { event: ConsensusEventType }) {
  return (
    <div className="flex flex-col gap-1 p-4 bg-white dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-800 shadow-sm">
      <div className="flex items-center gap-2 text-base font-semibold text-neutral-700 dark:text-neutral-200">
        <span className={`w-2 h-2 rounded-full ${event.type === 'finalized' ? 'bg-green-500' : 'bg-blue-500'}`}></span>
        {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
      </div>
      <div className="text-xs text-neutral-500 dark:text-neutral-400">{event.time}</div>
      <div className="text-sm text-neutral-800 dark:text-neutral-100">{event.description}</div>
    </div>
  );
}

function ConsensusFeed({ events }: { events: ConsensusEventType[] }) {
  // Advanced: Filtering, pagination
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 6;
  const filtered = useMemo(() => events.filter(e => e.type.includes(filter) || e.description.includes(filter)), [events, filter]);
  const paged = useMemo(() => filtered.slice((page-1)*pageSize, page*pageSize), [filtered, page]);
  const totalPages = Math.ceil(filtered.length / pageSize);
  return (
    <div className="w-full">
      <div className="flex gap-2 mb-2">
        <input className="border rounded px-2 py-1" placeholder="Filter by type or description" value={filter} onChange={e => setFilter(e.target.value)} />
      </div>
      <div className="flex flex-col gap-3 w-full max-w-xl">
        {paged.map((event, i) => <ConsensusEventCard key={i} event={event} />)}
      </div>
      <div className="flex gap-2 mt-4">
        <button disabled={page===1} onClick={()=>setPage(p=>p-1)} className="px-3 py-1 rounded border disabled:opacity-50">Prev</button>
        <span>Page {page} of {totalPages}</span>
        <button disabled={page===totalPages} onClick={()=>setPage(p=>p+1)} className="px-3 py-1 rounded border disabled:opacity-50">Next</button>
      </div>
    </div>
  );
}

export default function ConsensusPage() {
  const [events, setEvents] = useState<ConsensusEventType[]>([]);
  const [analytics, setAnalytics] = useState<{labels:string[],finalized:number[]}|null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string|null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    Promise.all([
      fetchConsensusEvents(),
      fetchConsensusAnalytics()
    ]).then(([events, analytics]) => {
      setEvents(events);
      setAnalytics(analytics);
      setLoading(false);
    }).catch(e => {
      setError("Failed to load consensus data");
      // Advanced error logging for diagnostics
      if (e instanceof Error) {
        console.error("ConsensusPage data load error:", e.message, e.stack);
      } else {
        console.error("ConsensusPage data load error:", e);
      }
      setLoading(false);
    });
    const interval = setInterval(() => {
      fetchConsensusEvents().then(setEvents).catch(()=>{});
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const consensusLineData = useMemo(() => analytics ? {
    labels: analytics.labels,
    datasets: [
      {
        label: "Blocks Finalized",
        data: analytics.finalized,
        borderColor: "#6366f1",
        backgroundColor: "rgba(99,102,241,0.1)",
        tension: 0.4,
        fill: true,
        pointRadius: 4,
        pointBackgroundColor: "#6366f1"
      }
    ]
  } : undefined, [analytics]);

  return (
    <div className="min-h-screen w-full flex flex-col gap-8 p-6 sm:p-10 bg-neutral-50 dark:bg-neutral-950">
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">Consensus Engine</h1>
      <section className="w-full bg-white dark:bg-neutral-900 rounded-xl shadow-md p-6 border border-neutral-200 dark:border-neutral-800">
        <div className="text-lg font-semibold mb-4 text-neutral-700 dark:text-neutral-200">Blocks Finalized (Last 7 Days)</div>
        <div className="h-64">
          {consensusLineData ? <Line data={consensusLineData} options={{
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { x: { grid: { color: "#e5e7eb" } }, y: { grid: { color: "#e5e7eb" } } }
          }} /> : <div className="text-neutral-500">No analytics data</div>}
        </div>
      </section>
      {loading ? <div className="text-lg">Loading events...</div> : error ? <div className="text-red-600">{error}</div> : <ConsensusFeed events={events} />}
    </div>
  );
}
