import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function Margin() {
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="md:col-span-2">
        <CardContent className="p-6">
          <h1 className="text-2xl font-bold text-white">Margin</h1>
          <p className="text-gray-400 mt-1">Borrow, collateral, interest, and liquidation thresholds.</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold text-white">Balances</h2>
          <div className="text-gray-400 mt-2">No borrowed assets.</div>
        </CardContent>
      </Card>
    </div>
  );
}
