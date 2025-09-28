import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function Futures() {
  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardContent className="p-6">
          <h1 className="text-2xl font-bold text-white">Futures Trading</h1>
          <p className="text-gray-400 mt-1">Perpetual swaps, leverage, funding rates, and risk controls.</p>
        </CardContent>
      </Card>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold text-white">Positions</h2>
            <div className="text-gray-400 mt-2">No open positions.</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold text-white">Orders</h2>
            <div className="text-gray-400 mt-2">No active orders.</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
