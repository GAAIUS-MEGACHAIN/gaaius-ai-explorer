import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function Options() {
  return (
    <div className="p-6 space-y-6">
      <Card>
        <CardContent className="p-6">
          <h1 className="text-2xl font-bold text-white">Options</h1>
          <p className="text-gray-400 mt-1">Calls, puts, greeks, expiries, IV, and strategies.</p>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold text-white">Chain</h2>
          <div className="text-gray-400 mt-2">Select an expiry to view strikes and premiums.</div>
        </CardContent>
      </Card>
    </div>
  );
}
