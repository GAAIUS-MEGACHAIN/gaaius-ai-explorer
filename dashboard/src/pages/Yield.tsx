import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function Yield() {
  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardContent className="p-6">
          <h1 className="text-2xl font-bold text-white">Yield Farming</h1>
          <p className="text-gray-400 mt-1">Auto-compounders, farm pools, and APR optimizer.</p>
        </CardContent>
      </Card>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1,2,3,4,5,6].map(i => (
          <Card key={i}>
            <CardContent className="p-4">
              <div className="text-white font-medium">AISEV/ETH Farm</div>
              <div className="text-xs text-gray-500">TVL $2.1M</div>
              <div className="text-sm text-white mt-2">APR 21.4%</div>
              <button className="mt-3 px-3 py-2 rounded-lg bg-blue-600 text-white text-sm">Stake</button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
