import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function Swap() {
  const [from, setFrom] = useState("AISEV");
  const [to, setTo] = useState("USDT");
  const [amount, setAmount] = useState("");
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="md:col-span-2">
        <CardContent className="p-6">
          <h1 className="text-2xl font-bold text-white">Swap / Bridge</h1>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#0b0f14] p-4 rounded-xl border border-[#1a2230]">
              <div className="text-xs text-gray-400 mb-1">From</div>
              <select className="w-full bg-[#0a0f13] rounded-lg px-3 py-2" value={from} onChange={(e)=>setFrom(e.target.value)}>
                <option>AISEV</option>
                <option>USDT</option>
                <option>ETH</option>
              </select>
              <input className="w-full bg-[#0a0f13] rounded-lg px-3 py-2 mt-3" placeholder="Amount" value={amount} onChange={(e)=>setAmount(e.target.value)} />
            </div>
            <div className="bg-[#0b0f14] p-4 rounded-xl border border-[#1a2230]">
              <div className="text-xs text-gray-400 mb-1">To</div>
              <select className="w-full bg-[#0a0f13] rounded-lg px-3 py-2" value={to} onChange={(e)=>setTo(e.target.value)}>
                <option>USDT</option>
                <option>AISEV</option>
                <option>ETH</option>
              </select>
              <div className="text-xs text-gray-500 mt-3">Estimated Output: 0.0000</div>
            </div>
          </div>
          <div className="mt-4 flex gap-3">
            <button className="px-4 py-2 rounded-xl bg-blue-600">Swap</button>
            <button className="px-4 py-2 rounded-xl bg-[#0f1720]">Bridge</button>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold text-white">Recent Swaps</h2>
          <ul className="mt-4 space-y-2 text-gray-300">
            <li className="flex justify-between"><span>AISEV → USDT</span><span>1,000</span></li>
            <li className="flex justify-between"><span>ETH → AISEV</span><span>2.4</span></li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
