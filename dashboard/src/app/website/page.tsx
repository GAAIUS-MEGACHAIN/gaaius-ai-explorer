
"use client";
import Link from "next/link";

const services = [
  {
    name: "Overview Dashboard",
    description: "Advanced analytics, KPIs, and real-time system health for the AISEV network.",
    link: "/",
  },
  {
    name: "Nodes",
    description: "Monitor, analyze, and manage all network nodes with live metrics and status.",
    link: "/nodes",
  },
  {
    name: "Jobs Marketplace",
    description: "View, schedule, and track distributed jobs and compute tasks.",
    link: "/jobs",
  },
  {
    name: "Consensus Engine",
    description: "Visualize consensus events, block finalization, and validator activity.",
    link: "/consensus",
  },
  {
    name: "Governance",
    description: "Participate in proposals, voting, and decentralized governance.",
    link: "/governance",
  },
  {
    name: "Block Explorer",
    description: "Explore blocks, transactions, and network activity in real time.",
    link: "/explorer",
  },
  {
    name: "Security Center",
    description: "Monitor security alerts, audits, and contract safety analytics.",
    link: "/security",
  },
  {
    name: "Settings",
    description: "Personalize your dashboard experience and privacy controls.",
    link: "/settings",
  },
  {
    name: "Token Creation & Management",
    description: "Create, configure, and manage the AISEV token and related assets.",
    link: "/token",
  },
];


export default function WebsiteLanding() {
  return (
    <div className="min-h-screen w-full flex flex-col gap-12 p-6 sm:p-10 bg-gradient-to-br from-blue-950 via-blue-900 to-gray-900">
      {/* Unified Hero & Service Grid Section */}
      <div className="w-full flex flex-col items-center gap-8 p-8 sm:p-14 bg-white/10 dark:bg-gray-900/80 rounded-3xl shadow-2xl border border-blue-800 max-w-5xl mx-auto mt-8">
        <h1 className="text-5xl font-extrabold text-blue-400 tracking-tight font-mono text-center mb-2">AISEV Network</h1>
        <div className="text-xl text-blue-200 font-semibold text-center">Welcome to the AISEV Ecosystem</div>
        <p className="text-blue-100 text-center max-w-2xl">AISEV is the next-generation platform for decentralized AI, DeFi, compute, and blockchain services. Explore our technology, community, and vision for the future of open, quantum-safe finance and AI.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full mt-6">
          {services.map((service, i) => (
            <Link key={i} href={service.link} className="bg-gradient-to-r from-blue-700 to-blue-500 text-white font-bold py-6 px-6 rounded-2xl shadow-lg hover:scale-105 transition-transform text-center flex flex-col gap-2 border border-blue-800">
              <div className="text-2xl font-bold text-white mb-1">{service.name}</div>
              <div className="text-blue-100 text-base">{service.description}</div>
              <span className="mt-2 text-blue-200 font-semibold">Explore &rarr;</span>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-blue-300 text-sm text-center">Learn more at <a href="https://aisev.org" className="underline hover:text-blue-400">aisev.org</a></div>
      </div>
      <footer className="mt-16 text-center text-blue-300 text-sm">
        &copy; {new Date().getFullYear()} AISEV Network. All rights reserved.
      </footer>
    </div>
  );
}
