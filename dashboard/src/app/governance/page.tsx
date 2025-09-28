
"use client";
import { useState, useEffect, useMemo } from "react";
import dynamic from "next/dynamic";
import { fetchProposals, fetchProposalPie, Proposal as ProposalType } from "./api";

const Pie = dynamic(() => import("react-chartjs-2").then(mod => mod.Pie), { ssr: false });

function ProposalCard({ proposal }: { proposal: ProposalType }) {
  return (
    <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-md p-6 border border-neutral-200 dark:border-neutral-800 flex flex-col gap-2 min-w-[220px] max-w-[300px]">
      <div className="flex items-center gap-2 mb-2 text-lg font-semibold text-neutral-700 dark:text-neutral-200">
        <span className={`w-3 h-3 rounded-full ${proposal.status === 'passed' ? 'bg-green-500' : proposal.status === 'active' ? 'bg-blue-500' : 'bg-yellow-500'}`}></span>
        Proposal #{proposal.id}
      </div>
      <div className="text-sm text-neutral-600 dark:text-neutral-300">{proposal.title}</div>
      <div className="flex gap-4 mt-2">
        <div className="flex flex-col text-xs">
          <span className="font-semibold">Votes For</span>
          <span>{proposal.votesFor}</span>
        </div>
        <div className="flex flex-col text-xs">
          <span className="font-semibold">Votes Against</span>
          <span>{proposal.votesAgainst}</span>
        </div>
        <div className="flex flex-col text-xs">
          <span className="font-semibold">Quorum</span>
          <span>{proposal.quorum}%</span>
        </div>
      </div>
    </div>
  );
}

function ProposalList({ proposals }: { proposals: ProposalType[] }) {
  // Advanced: Filtering, sorting, pagination
  const [filter, setFilter] = useState("");
  const [sort, setSort] = useState<"votesFor"|"votesAgainst"|"quorum"|"status">("votesFor");
  const [page, setPage] = useState(1);
  const pageSize = 4;
  const filtered = useMemo(() => proposals.filter(p => p.id.toString().includes(filter) || p.status.includes(filter) || p.title.includes(filter)), [proposals, filter]);
  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      if (sort === "status") {
        return b.status.localeCompare(a.status);
      } else if (sort === "quorum") {
        return parseFloat(b.quorum) - parseFloat(a.quorum);
      } else {
        return (b[sort] as number) - (a[sort] as number);
      }
    });
  }, [filtered, sort]);
  const paged = useMemo(() => sorted.slice((page-1)*pageSize, page*pageSize), [sorted, page]);
  const totalPages = Math.ceil(sorted.length / pageSize);
  return (
    <div className="w-full">
      <div className="flex gap-2 mb-2">
        <input className="border rounded px-2 py-1" placeholder="Filter by ID, status, or title" value={filter} onChange={e => setFilter(e.target.value)} />
  <select className="border rounded px-2 py-1" value={sort} onChange={e => setSort(e.target.value as "votesFor"|"votesAgainst"|"quorum"|"status")}> 
          <option value="votesFor">Votes For</option>
          <option value="votesAgainst">Votes Against</option>
          <option value="quorum">Quorum</option>
          <option value="status">Status</option>
        </select>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {paged.map((proposal, i) => <ProposalCard key={i} proposal={proposal} />)}
      </div>
      <div className="flex gap-2 mt-4">
        <button disabled={page===1} onClick={()=>setPage(p=>p-1)} className="px-3 py-1 rounded border disabled:opacity-50">Prev</button>
        <span>Page {page} of {totalPages}</span>
        <button disabled={page===totalPages} onClick={()=>setPage(p=>p+1)} className="px-3 py-1 rounded border disabled:opacity-50">Next</button>
      </div>
    </div>
  );
}

export default function GovernancePage() {
  const [proposals, setProposals] = useState<ProposalType[]>([]);
  const [pie, setPie] = useState<{labels:string[],data:number[]}|null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string|null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    Promise.all([
      fetchProposals(),
      fetchProposalPie()
    ]).then(([proposals, pie]) => {
      setProposals(proposals);
      setPie(pie);
      setLoading(false);
    }).catch(e => {
      setError("Failed to load governance data");
      // Advanced error logging for diagnostics
      if (e instanceof Error) {
        console.error("GovernancePage data load error:", e.message, e.stack);
      } else {
        console.error("GovernancePage data load error:", e);
      }
      setLoading(false);
    });
    const interval = setInterval(() => {
      fetchProposals().then(setProposals).catch(()=>{});
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const proposalPieData = useMemo(() => pie ? {
    labels: pie.labels,
    datasets: [
      {
        label: "Proposals",
        data: pie.data,
        backgroundColor: ["#10b981", "#6366f1", "#f59e42"],
        borderWidth: 0
      }
    ]
  } : undefined, [pie]);

  return (
    <div className="min-h-screen w-full flex flex-col gap-8 p-6 sm:p-10 bg-neutral-50 dark:bg-neutral-950">
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">Governance</h1>
      {loading ? <div className="text-lg">Loading proposals...</div> : error ? <div className="text-red-600">{error}</div> : <ProposalList proposals={proposals} />}
      <section className="w-full bg-white dark:bg-neutral-900 rounded-xl shadow-md p-6 border border-neutral-200 dark:border-neutral-800 mt-8">
        <div className="text-lg font-semibold mb-4 text-neutral-700 dark:text-neutral-200">Proposal Status Distribution</div>
        <div className="h-64">
          {proposalPieData ? <Pie data={proposalPieData} options={{
            responsive: true,
            plugins: { legend: { position: "bottom" } }
          }} /> : <div className="text-neutral-500">No distribution data</div>}
        </div>
      </section>
    </div>
  );
}
