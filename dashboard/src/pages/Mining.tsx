
import React, { useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Card from "../components/Card";
import { useMiningStore } from "../store/miningStore";

export default function Mining() {
  const { isMining, hashrate, mined, toggleMining, simulateMining } = useMiningStore();

  useEffect(() => {
    if (!isMining) return;
    const interval = setInterval(() => {
      simulateMining();
    }, 2000);
    return () => clearInterval(interval);
  }, [isMining, simulateMining]);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-950">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card title="GPU Mining Status">
            <div className="flex flex-col gap-2">
              <span className={`font-bold ${isMining ? "text-green-400" : "text-red-400"}`}>{isMining ? "Active" : "Stopped"}</span>
              <button
                className={`mt-2 px-4 py-2 rounded-xl font-semibold transition-colors ${isMining ? "bg-red-600 hover:bg-red-700" : "bg-cyan-500 hover:bg-cyan-600"} text-white`}
                onClick={toggleMining}
                aria-label={isMining ? "Stop Mining" : "Start Mining"}
              >
                {isMining ? "Stop Mining" : "Start Mining"}
              </button>
            </div>
          </Card>
          <Card title="Hashrate">
            <span className="text-2xl font-bold text-blue-400">{hashrate.toFixed(2)} GH/s</span>
          </Card>
          <Card title="Mined AISEV">
            <span className="text-2xl font-bold text-cyan-400">{mined.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
          </Card>
          <Card title="Switch to Rendering">
            <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-4 py-2 rounded-xl transition-colors">Shift to Rendering</button>
            <div className="text-xs text-gray-400 mt-2">(Coming soon: automatic GPU shift logic)</div>
          </Card>
        </main>
      </div>
    </div>
  );
}
