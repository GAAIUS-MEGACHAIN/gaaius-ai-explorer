import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function Defi() {
  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardContent className="p-6">
            <h1 className="text-2xl font-bold text-white">DeFi Overview</h1>
            <p className="text-gray-400 mt-1">Lending, borrowing, AMMs, and yield strategies across GAAIUS and bridged ecosystems.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              {[
                { label: "Total Value Locked", value: "$124,582,110" },
                { label: "Active Pools", value: "128" },
                { label: "Avg. APY", value: "12.7%" },
              ].map((m) => (
                <div key={m.label} className="bg-[#0b0f14] rounded-xl p-4 border border-[#1a2230]">
                  <div className="text-xs text-gray-400">{m.label}</div>
                  <div className="text-xl text-white font-semibold mt-1">{m.value}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold text-white">Top Protocols</h2>
            <ul className="mt-4 space-y-3 text-gray-300">
              <li className="flex justify-between"><span>AmmX</span><span>TVL $45.2M</span></li>
              <li className="flex justify-between"><span>GaaiLend</span><span>TVL $32.8M</span></li>
              <li className="flex justify-between"><span>Vortex</span><span>TVL $18.4M</span></li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold text-white">Pools</h2>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {[1,2,3,4,5,6].map((i) => (
              <div key={i} className="rounded-xl p-4 border border-[#1a2230] bg-[#0b0f14]">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-medium">AISEV/USDT</div>
                    <div className="text-xs text-gray-500">Fee 0.3% · TVL $3.1M</div>
                  </div>
                  <div className="text-right">
                    <div className="text-white font-semibold">APR 14.2%</div>
                    <button className="mt-2 text-sm px-3 py-1 rounded-lg bg-blue-600">Add Liquidity</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
