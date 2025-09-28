"use client";
import { useState, useEffect } from "react";

export default function MiningPage() {
  const [running, setRunning] = useState(false);
  const [hashRate, setHashRate] = useState(0);
  useEffect(() => {
    let t: NodeJS.Timeout | undefined;
    if (running) {
      t = setInterval(() => setHashRate((h) => Math.round((h + Math.random() * 5) * 100) / 100), 1000);
    } else {
      setHashRate(0);
    }
    return () => { if (t) clearInterval(t); };
  }, [running]);
  return (
    <main className="p-6">
      <div className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-400">Mining</div>
            <div className="text-2xl text-white font-bold">{running ? 'Running' : 'Stopped'}</div>
            <div className="text-sm text-gray-500">Hashrate: {hashRate} H/s</div>
          </div>
          <div className="flex gap-3">
            <button className={`px-4 py-2 rounded-xl ${running ? 'bg-red-600' : 'bg-green-600'}`} onClick={() => setRunning(!running)}>{running ? 'Stop' : 'Start'}</button>
          </div>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-4">
          <div className="text-sm text-gray-400">Recent Blocks Mined</div>
          <ul className="mt-3 space-y-2 text-gray-300">
            <li>Block #12345 - Reward 12.5</li>
            <li>Block #12344 - Reward 0.5</li>
          </ul>
        </div>
        <div className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-4">
          <div className="text-sm text-gray-400">Node Status</div>
          <div className="mt-3">Connected to 12 peers · Last block 2s ago</div>
        </div>
      </div>
    </main>
  );
}
