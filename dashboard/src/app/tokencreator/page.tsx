"use client";
import { useState } from "react";

export default function TokenCreatorPage() {
  const [name, setName] = useState("");
  const [supply, setSupply] = useState("1000000");
  const [decimals, setDecimals] = useState(18);
  const deploy = () => {
    if(!name) return alert('Token name required');
    alert(`Deploying ${name} with supply ${supply} and decimals ${decimals}`);
  };
  return (
    <main className="p-6">
      <div className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-4">
        <div className="text-sm text-gray-400">Create Token</div>
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
          <input className="bg-[#0a0f13] px-3 py-2 rounded-lg text-sm text-white" placeholder="Token name" value={name} onChange={(e)=>setName(e.target.value)} />
          <input className="bg-[#0a0f13] px-3 py-2 rounded-lg text-sm text-white" placeholder="Total supply" value={supply} onChange={(e)=>setSupply(e.target.value)} />
          <input type="number" className="bg-[#0a0f13] px-3 py-2 rounded-lg text-sm text-white" value={decimals} onChange={(e)=>setDecimals(Number(e.target.value))} />
          <button className="px-4 py-2 rounded-xl bg-blue-600" onClick={deploy}>Deploy</button>
        </div>
      </div>
    </main>
  );
}
