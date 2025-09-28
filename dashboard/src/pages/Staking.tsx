
import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Card from "../components/Card";
import { useStakingStore } from "../store/stakingStore";

export default function Staking() {
  const { stakes, rewards, addStake, completeStake } = useStakingStore();
  const [amount, setAmount] = useState("");
  const [duration, setDuration] = useState("");
  const [error, setError] = useState("");

  const handleStake = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(amount);
    const dur = parseInt(duration);
    if (isNaN(amt) || amt <= 0 || isNaN(dur) || dur <= 0) {
      setError("Enter valid amount and duration");
      return;
    }
    setError("");
    addStake({ amount: amt, duration: dur });
    setAmount("");
    setDuration("");
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-950">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card title="Stake AISEV">
            <form className="flex flex-col gap-4" onSubmit={handleStake}>
              <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                className="p-2 rounded border border-gray-700 bg-gray-900 text-white"
              />
              <input
                type="number"
                placeholder="Duration (days)"
                value={duration}
                onChange={e => setDuration(e.target.value)}
                className="p-2 rounded border border-gray-700 bg-gray-900 text-white"
              />
              <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-4 py-2 rounded-xl transition-colors">Stake</button>
              {error && <div className="text-red-400 text-xs">{error}</div>}
            </form>
          </Card>
          <Card title="Current Stakes">
            <ul className="text-sm text-gray-200 space-y-1 max-h-64 overflow-y-auto pr-2">
              {stakes.map(stake => (
                <li key={stake.id} className="flex justify-between items-center">
                  <span>
                    {stake.amount} AISEV for {stake.duration}d
                    <span className={`ml-2 px-2 py-0.5 rounded text-xs ${stake.status === "active" ? "bg-green-900 text-green-400" : "bg-gray-700 text-gray-400"}`}>
                      {stake.status}
                    </span>
                  </span>
                  {stake.status === "active" && (
                    <button
                      className="ml-2 px-2 py-1 bg-cyan-700 text-white rounded hover:bg-cyan-800 text-xs"
                      onClick={() => completeStake(stake.id)}
                    >
                      Complete
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </Card>
          <Card title="Rewards">
            <div className="text-2xl font-bold text-cyan-400">{rewards.toFixed(2)} AISEV</div>
            <ul className="mt-4 text-sm text-gray-200 space-y-1 max-h-40 overflow-y-auto pr-2">
              {stakes.filter(s => s.status === "completed").map(s => (
                <li key={s.id}>
                  +{s.rewards.toFixed(2)} AISEV from {s.amount} staked
                </li>
              ))}
            </ul>
          </Card>
        </main>
      </div>
    </div>
  );
}
