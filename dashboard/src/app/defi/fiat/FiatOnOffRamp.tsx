"use client";
import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from "chart.js";
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

type FiatCurrency = "USD" | "EUR" | "GBP";
type CryptoCurrency = "AISEV" | "BTC" | "ETH";

interface P2POffer {
  id: string;
  fiat: FiatCurrency;
  crypto: CryptoCurrency;
  rate: number;
  min: number;
  max: number;
  available: number;
  paymentMethods: string[];
  user: string;
  type: "Buy" | "Sell";
}

interface EscrowTrade {
  id: string;
  offer: P2POffer;
  amount: number;
  status: "Pending" | "Released" | "Disputed" | "Cancelled";
  startedAt: string;
  completedAt?: string;
}

const mockOffers: P2POffer[] = [
  { id: "1", fiat: "USD", crypto: "AISEV", rate: 1.05, min: 50, max: 1000, available: 500, paymentMethods: ["PayPal", "CashApp"], user: "alice", type: "Buy" },
  { id: "2", fiat: "USD", crypto: "AISEV", rate: 1.03, min: 100, max: 2000, available: 1200, paymentMethods: ["Zelle", "Venmo"], user: "bob", type: "Sell" },
  { id: "3", fiat: "EUR", crypto: "BTC", rate: 29000, min: 200, max: 5000, available: 0.5, paymentMethods: ["SEPA"], user: "carol", type: "Buy" },
  // ...more offers
];

const mockVolumeHistory = {
  labels: ["2025-08-01", "2025-08-08", "2025-08-15", "2025-08-22", "2025-08-26"],
  datasets: [
    {
      label: "P2P Volume (USD)",
      data: [12000, 18000, 15000, 21000, 25000],
      borderColor: "#10b981",
      backgroundColor: "rgba(16,185,129,0.2)",
      tension: 0.3,
    },
  ],
};

function OfferTable({ offers, onSelect }: { offers: P2POffer[]; onSelect: (offer: P2POffer) => void }) {
  return (
    <div className="overflow-x-auto rounded-lg border bg-white dark:bg-neutral-900 shadow mt-4">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-neutral-100 dark:bg-neutral-800">
            <th className="px-2 py-2">Type</th>
            <th className="px-2 py-2">Fiat</th>
            <th className="px-2 py-2">Crypto</th>
            <th className="px-2 py-2">Rate</th>
            <th className="px-2 py-2">Min</th>
            <th className="px-2 py-2">Max</th>
            <th className="px-2 py-2">Available</th>
            <th className="px-2 py-2">Payment</th>
            <th className="px-2 py-2">User</th>
            <th className="px-2 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {offers.map((offer, i) => (
            <tr key={offer.id} className={i % 2 === 0 ? "bg-neutral-50 dark:bg-neutral-950" : "hover:bg-neutral-100 dark:hover:bg-neutral-800"}>
              <td className="px-2 py-1">{offer.type}</td>
              <td className="px-2 py-1">{offer.fiat}</td>
              <td className="px-2 py-1">{offer.crypto}</td>
              <td className="px-2 py-1">{offer.rate}</td>
              <td className="px-2 py-1">{offer.min}</td>
              <td className="px-2 py-1">{offer.max}</td>
              <td className="px-2 py-1">{offer.available}</td>
              <td className="px-2 py-1">{offer.paymentMethods.join(", ")}</td>
              <td className="px-2 py-1">{offer.user}</td>
              <td className="px-2 py-1">
                <button className="bg-emerald-600 text-white px-2 py-1 rounded hover:bg-emerald-700 text-xs" onClick={() => onSelect(offer)}>
                  Trade
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function EscrowTradePanel({ trade, onRelease, onCancel }: { trade: EscrowTrade; onRelease: () => void; onCancel: () => void }) {
  return (
    <div className="p-4 border rounded-lg bg-white dark:bg-neutral-900 shadow flex flex-col gap-2 mt-4">
      <div className="font-semibold">Escrow Trade #{trade.id}</div>
      <div>Offer: <span className="font-mono">{trade.offer.type} {trade.offer.crypto} for {trade.offer.fiat}</span></div>
      <div>Amount: <span className="font-mono">{trade.amount}</span></div>
      <div>Status: <span className="font-mono">{trade.status}</span></div>
      <div>Started: <span className="font-mono">{new Date(trade.startedAt).toLocaleString()}</span></div>
      {trade.status === "Pending" && (
        <div className="flex gap-2 mt-2">
          <button className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700" onClick={onRelease}>Release</button>
          <button className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700" onClick={onCancel}>Cancel</button>
        </div>
      )}
      {trade.status === "Released" && <div className="text-emerald-600 font-bold">Funds released</div>}
      {trade.status === "Disputed" && <div className="text-red-600 font-bold">Dispute in progress</div>}
      {trade.status === "Cancelled" && <div className="text-neutral-500">Trade cancelled</div>}
    </div>
  );
}

function ComplianceNotice() {
  return (
    <div className="p-4 border rounded-lg bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 shadow mt-4">
      <div className="font-semibold">Notice</div>
      <div>This platform is fully decentralized and non-custodial. No KYC is required. All fiat on/off-ramp trades are peer-to-peer and escrowed on-chain. Please comply with your local laws and exercise caution when trading with unknown parties.</div>
    </div>
  );
}

export default function FiatOnOffRamp() {
  const [offers, setOffers] = useState<P2POffer[]>(mockOffers);
  const [fiatFilter, setFiatFilter] = useState<FiatCurrency | "">("");
  const [cryptoFilter, setCryptoFilter] = useState<CryptoCurrency | "">("");
  const [selectedOffer, setSelectedOffer] = useState<P2POffer | null>(null);
  const [escrowTrade, setEscrowTrade] = useState<EscrowTrade | null>(null);
  const [amount, setAmount] = useState<number>(0);
  const [error, setError] = useState<string>("");
  const [trades, setTrades] = useState<EscrowTrade[]>([]);

  useEffect(() => {
    // Could fetch offers and trades from backend here
  }, []);

  const handleSelectOffer = (offer: P2POffer) => {
    setSelectedOffer(offer);
    setAmount(offer.min);
    setError("");
  };

  // Filtering logic for offers
  const filteredOffers = offers.filter(o =>
    (fiatFilter ? o.fiat === fiatFilter : true) &&
    (cryptoFilter ? o.crypto === cryptoFilter : true)
  );

  const handleStartTrade = () => {
    if (!selectedOffer) return;
    if (amount < selectedOffer.min || amount > selectedOffer.max) {
      setError(`Amount must be between ${selectedOffer.min} and ${selectedOffer.max}`);
      return;
    }
    if (amount > selectedOffer.available) {
      setError("Not enough available for this offer.");
      return;
    }
    const trade: EscrowTrade = {
      id: `ESCROW${trades.length + 1}`,
      offer: selectedOffer,
      amount,
      status: "Pending",
      startedAt: new Date().toISOString(),
    };
    setEscrowTrade(trade);
    setTrades(prev => [trade, ...prev]);
    setError("");
    // Update offers: decrease available for the selected offer
    setOffers(prev => prev.map(o => o.id === selectedOffer.id ? { ...o, available: o.available - amount } : o));
  };

  const handleRelease = () => {
    if (!escrowTrade) return;
    setEscrowTrade({ ...escrowTrade, status: "Released", completedAt: new Date().toISOString() });
    setTrades(prev => prev.map(t => t.id === escrowTrade.id ? { ...t, status: "Released", completedAt: new Date().toISOString() } : t));
  };

  const handleCancel = () => {
    if (!escrowTrade) return;
    setEscrowTrade({ ...escrowTrade, status: "Cancelled", completedAt: new Date().toISOString() });
    setTrades(prev => prev.map(t => t.id === escrowTrade.id ? { ...t, status: "Cancelled", completedAt: new Date().toISOString() } : t));
  };

  return (
    <div className="min-h-screen w-full flex flex-col gap-8 p-6 sm:p-10 bg-neutral-50 dark:bg-neutral-950">
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">Fiat On/Off-Ramp (P2P, No KYC)</h1>
      <ComplianceNotice />
      <div className="mb-4 flex gap-4">
        <div>
          <label className="block font-semibold">Fiat Filter</label>
          <select value={fiatFilter} onChange={e => setFiatFilter(e.target.value as FiatCurrency | "")}
            className="input input-bordered">
            <option value="">All</option>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
          </select>
        </div>
        <div>
          <label className="block font-semibold">Crypto Filter</label>
          <select value={cryptoFilter} onChange={e => setCryptoFilter(e.target.value as CryptoCurrency | "")}
            className="input input-bordered">
            <option value="">All</option>
            <option value="AISEV">AISEV</option>
            <option value="BTC">BTC</option>
            <option value="ETH">ETH</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="col-span-1 md:col-span-2 flex flex-col gap-4">
          <OfferTable offers={filteredOffers} onSelect={handleSelectOffer} />
          {selectedOffer && !escrowTrade && (
            <div className="p-4 border rounded-lg bg-white dark:bg-neutral-900 shadow flex flex-col gap-2 mt-4">
              <div className="font-semibold">Trade with {selectedOffer.user}</div>
              <div>Type: <span className="font-mono">{selectedOffer.type}</span></div>
              <div>Rate: <span className="font-mono">{selectedOffer.rate}</span></div>
              <div>Available: <span className="font-mono">{selectedOffer.available}</span></div>
              <div>Payment Methods: <span className="font-mono">{selectedOffer.paymentMethods.join(", ")}</span></div>
              <div className="flex gap-2 items-center mt-2">
                <label>Amount:</label>
                <input type="number" min={selectedOffer.min} max={selectedOffer.max} value={amount} onChange={e => setAmount(Number(e.target.value))} className="border rounded px-2 py-1 w-24" />
              </div>
              {error && <div className="text-red-500 text-xs">{error}</div>}
              <button className="mt-2 bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700" onClick={handleStartTrade}>Start Escrow Trade</button>
            </div>
          )}
          {escrowTrade && (
            <EscrowTradePanel trade={escrowTrade} onRelease={handleRelease} onCancel={handleCancel} />
          )}
        </div>
        <div className="bg-white dark:bg-neutral-900 rounded-lg shadow p-4">
          <div className="font-semibold mb-2">P2P Volume History</div>
          <Line data={mockVolumeHistory} options={{ responsive: true, plugins: { legend: { display: false } } }} height={80} />
        </div>
      </div>
      <div className="bg-white dark:bg-neutral-900 rounded-lg shadow p-4 mt-8">
        <div className="font-semibold mb-2">Escrow Trade History</div>
        {trades.length === 0 ? (
          <div className="text-neutral-500">No trades yet.</div>
        ) : (
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-neutral-100 dark:bg-neutral-800">
                <th className="px-2 py-2">ID</th>
                <th className="px-2 py-2">Type</th>
                <th className="px-2 py-2">Fiat</th>
                <th className="px-2 py-2">Crypto</th>
                <th className="px-2 py-2">Amount</th>
                <th className="px-2 py-2">Status</th>
                <th className="px-2 py-2">Started</th>
                <th className="px-2 py-2">Completed</th>
              </tr>
            </thead>
            <tbody>
                {trades.map((t) => (
                  <tr key={t.id}>
                  <td className="px-2 py-1 font-mono">{t.id}</td>
                  <td className="px-2 py-1">{t.offer.type}</td>
                  <td className="px-2 py-1">{t.offer.fiat}</td>
                  <td className="px-2 py-1">{t.offer.crypto}</td>
                  <td className="px-2 py-1">{t.amount}</td>
                  <td className="px-2 py-1">{t.status}</td>
                  <td className="px-2 py-1 font-mono">{new Date(t.startedAt).toLocaleString()}</td>
                  <td className="px-2 py-1 font-mono">{t.completedAt ? new Date(t.completedAt).toLocaleString() : "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}