import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function Spot() {
  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <Card className="lg:col-span-2">
        <CardContent className="p-0">
          <div className="p-6">
            <h1 className="text-2xl font-bold text-white">Spot Trading</h1>
          </div>
          <div className="h-96 bg-[#07121a] rounded-b-2xl" aria-label="Chart area" />
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold text-white">Order Book</h2>
          <div className="mt-4 space-y-1 text-sm">
            <div className="flex justify-between text-red-400">0.0321 · 120</div>
            <div className="flex justify-between text-green-400">0.0318 · 80</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
