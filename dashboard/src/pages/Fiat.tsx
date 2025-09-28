import React from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function Fiat() {
  return (
    <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardContent className="p-6">
          <h1 className="text-2xl font-bold text-white">Fiat On/Off-Ramp</h1>
          <p className="text-gray-400 mt-1">Buy & sell crypto via Transak, Ramp, MoonPay, Stripe.</p>
          <button className="mt-4 px-4 py-2 rounded-xl bg-blue-600">Open Buy Widget</button>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold text-white">Limits & KYC</h2>
          <ul className="mt-3 space-y-2 text-gray-300 text-sm">
            <li>Daily limit: $10,000</li>
            <li>KYC Level: Tier 2</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
