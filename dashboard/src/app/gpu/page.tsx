"use client";
import { useEffect, useState } from "react";

interface Miner {
  id: string;
  status: string;
  lastActive: string;
  assignedJob?: string;
}

export default function GPUPage() {
  const [miners, setMiners] = useState<Miner[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch("/api/storage/miners")
      .then(res => res.json())
      .then(data => setMiners(data.miners || []))
      .catch(e => {
        console.error("Error loading GPU offers:", e);
        setError("Failed to load GPU offers");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-cyan-400">GPU Marketplace</h1>
      {loading && <div className="text-gray-400">Loading GPU offers...</div>}
      {error && <div className="text-red-500">{error}</div>}
      {!loading && !error && miners.length === 0 && <div className="text-gray-400">No GPU offers available.</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {miners.map((miner) => (
          <div key={miner.id} className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-6 flex flex-col gap-2">
            <div className="text-lg font-semibold text-white">Miner: {miner.id}</div>
            <div className="text-gray-400 text-sm">Status: {miner.status}</div>
            <div className="text-gray-300 text-xs">Last Active: {new Date(miner.lastActive).toLocaleString()}</div>
            <div className="text-xs text-green-400">{miner.status === "idle" ? "Available" : "Busy"}</div>
            <button
              className={`mt-2 px-4 py-2 rounded-xl ${miner.status === "idle" ? "bg-blue-600" : "bg-gray-700 cursor-not-allowed"} text-white`}
              disabled={miner.status !== "idle"}
            >
              {miner.status === "idle" ? "Rent Now" : "Unavailable"}
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
