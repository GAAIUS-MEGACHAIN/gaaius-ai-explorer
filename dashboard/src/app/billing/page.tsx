"use client";

export default function BillingPage() {
  return (
    <main className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-cyan-400">Billing & Usage</h1>
      <div className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-white mb-2">Your Usage</h2>
        <ul className="text-gray-300 mb-4">
          <li>GPU Hours: 12.5</li>
          <li>Compute Hours: 34.2</li>
          <li>AI Jobs: 7</li>
          <li>Tokens Created: 2</li>
        </ul>
        <h2 className="text-xl font-semibold text-white mb-2">Billing History</h2>
        <ul className="text-gray-300">
          <li>2025-08-01: 2.5 GAAIUS MEGACHAIN</li>
          <li>2025-07-15: 1.2 GAAIUS MEGACHAIN</li>
        </ul>
      </div>
    </main>
  );
}
