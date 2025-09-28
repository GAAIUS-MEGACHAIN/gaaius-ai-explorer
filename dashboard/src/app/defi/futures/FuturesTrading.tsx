"use client";
import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from "chart.js";
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

type FuturesSide = "Long" | "Short";
interface FuturesContract {
  symbol: string;
  expiry: string;
  price: number;
  marginReq: number;
  tickSize: number;
  contractSize: number;
}

interface FuturesPosition {
  id: string;
  contract: FuturesContract;
  side: FuturesSide;
  size: number;
  entryPrice: number;
  margin: number;
  pnl: number;
  openedAt: string;
  closedAt?: string;
}

interface FuturesOrder {
  contract: FuturesContract;
  side: FuturesSide;
  size: number;
  price: number;
  timestamp: string;
}

const mockContracts: FuturesContract[] = [
  { symbol: "AISEV-SEP25", expiry: "2025-09-30", price: 108, marginReq: 0.1, tickSize: 0.01, contractSize: 100 },
  { symbol: "BTC-SEP25", expiry: "2025-09-30", price: 65000, marginReq: 0.12, tickSize: 1, contractSize: 1 },
  { symbol: "ETH-SEP25", expiry: "2025-09-30", price: 3500, marginReq: 0.11, tickSize: 0.1, contractSize: 10 },
];

const mockPriceHistory = {
  labels: ["2025-08-01", "2025-08-08", "2025-08-15", "2025-08-22", "2025-08-26"],
  datasets: [
    {
      label: "AISEV Futures Price",
      data: [100, 104, 107, 112, 108],
      borderColor: "#6366f1",
      backgroundColor: "rgba(99,102,241,0.2)",
      tension: 0.3,
    },
  ],
};

function FuturesOrderForm({ onOrder, error }: { onOrder: (order: FuturesOrder) => void; error: string }) {
  const [contract, setContract] = useState<FuturesContract>(mockContracts[0]);
  const [side, setSide] = useState<FuturesSide>("Long");
  const [size, setSize] = useState<number>(1);
  const [price, setPrice] = useState<number>(contract.price);
  const [submitting, setSubmitting] = useState<boolean>(false);

  useEffect(() => {
    setPrice(contract.price);
  }, [contract]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await new Promise((res) => setTimeout(res, 800));
      onOrder({
        contract,
        side,
        size,
        price,
        timestamp: new Date().toISOString(),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="flex flex-col gap-2 p-4 border rounded-lg bg-white dark:bg-neutral-900 shadow" onSubmit={handleSubmit}>
      <div className="font-semibold">Open Futures Position</div>
      <div className="flex gap-2 items-center">
        <label>Contract:</label>
        <select value={contract.symbol} onChange={e => setContract(mockContracts.find(c => c.symbol === e.target.value) || mockContracts[0])} className="border rounded px-2 py-1">
          {mockContracts.map(c => <option key={c.symbol} value={c.symbol}>{c.symbol} (Exp: {c.expiry})</option>)}
        </select>
      </div>
      <div className="flex gap-2 items-center">
        <label>Side:</label>
        <select value={side} onChange={e => setSide(e.target.value as FuturesSide)} className="border rounded px-2 py-1">
          <option>Long</option>
          <option>Short</option>
        </select>
      </div>
      <div className="flex gap-2 items-center">
        <label>Size:</label>
        <input type="number" min={1} value={size} onChange={e => setSize(Number(e.target.value))} className="border rounded px-2 py-1 w-20" />
      </div>
      <div className="flex gap-2 items-center">
        <label>Entry Price:</label>
        <input type="number" min={1} value={price} onChange={e => setPrice(Number(e.target.value))} className="border rounded px-2 py-1 w-24" />
      </div>
      <div className="flex gap-2 items-center">
        <label>Margin Req:</label>
        <span className="font-mono">{(contract.marginReq * 100).toFixed(2)}%</span>
      </div>
      {error && <div className="text-red-500 text-xs">{error}</div>}
      <button type="submit" disabled={submitting} className="mt-2 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 disabled:opacity-60">
        {submitting ? "Opening..." : "Open Position"}
      </button>
    </form>
  );
}

function FuturesPositionTable({ positions, onClose }: { positions: FuturesPosition[]; onClose: (id: string) => void }) {
  return (
    <div className="overflow-x-auto rounded-lg border bg-white dark:bg-neutral-900 shadow mt-4">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-neutral-100 dark:bg-neutral-800">
            <th className="px-2 py-2">ID</th>
            <th className="px-2 py-2">Contract</th>
            <th className="px-2 py-2">Side</th>
            <th className="px-2 py-2">Size</th>
            <th className="px-2 py-2">Entry</th>
            <th className="px-2 py-2">Margin</th>
            <th className="px-2 py-2">PnL</th>
            <th className="px-2 py-2">Opened</th>
            <th className="px-2 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {positions.map(pos => (
            <tr key={pos.id} className={pos.pnl < 0 ? "bg-red-50 dark:bg-red-900" : "bg-green-50 dark:bg-green-900"}>
              <td className="px-2 py-1 font-mono">{pos.id}</td>
              <td className="px-2 py-1">{pos.contract.symbol}</td>
              <td className="px-2 py-1">{pos.side}</td>
              <td className="px-2 py-1">{pos.size}</td>
              <td className="px-2 py-1">{pos.entryPrice}</td>
              <td className="px-2 py-1">{pos.margin}</td>
              <td className="px-2 py-1">{pos.pnl}</td>
              <td className="px-2 py-1 font-mono">{new Date(pos.openedAt).toLocaleString()}</td>
              <td className="px-2 py-1">
                <button className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700 text-xs" onClick={() => onClose(pos.id)}>
                  Close
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FuturesAnalytics({ positions }: { positions: FuturesPosition[] }) {
  // Calculate total margin, PnL, etc.
  const totalMargin = positions.reduce((sum, p) => sum + p.margin, 0);
  const totalPnL = positions.reduce((sum, p) => sum + p.pnl, 0);
  return (
    <div className="p-4 border rounded-lg bg-white dark:bg-neutral-900 shadow flex flex-col gap-2 mt-4">
      <div className="font-semibold">Futures Analytics</div>
      <div>Total Margin Used: <span className="font-mono">{totalMargin.toFixed(2)}</span></div>
      <div>Total PnL: <span className="font-mono">{totalPnL.toFixed(2)}</span></div>
      <div className="text-xs text-neutral-500">(Advanced analytics, Greeks, funding rates coming soon)</div>
    </div>
  );
}

export default function FuturesTrading() {
  const [positions, setPositions] = useState<FuturesPosition[]>([]);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    // Could fetch open positions from backend here
  }, []);

  const handleOrder = (order: FuturesOrder) => {
    if (order.size > 1000) {
      setError("Order size too large for futures.");
      return;
    }
    // Simulate position opening
    const id = `FUT${positions.length + 1}`;
    const margin = order.size * order.price * order.contract.marginReq;
    const newPos: FuturesPosition = {
      id,
      contract: order.contract,
      side: order.side,
      size: order.size,
      entryPrice: order.price,
      margin: Number(margin.toFixed(2)),
      pnl: 0,
      openedAt: order.timestamp,
    };
    setPositions(prev => [newPos, ...prev]);
    setError("");
  };

  const handleClose = (id: string) => {
    setPositions(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen w-full flex flex-col gap-8 p-6 sm:p-10 bg-neutral-50 dark:bg-neutral-950">
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">Futures Trading</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="col-span-1 md:col-span-2 flex flex-col gap-4">
          <FuturesOrderForm onOrder={handleOrder} error={error} />
          <FuturesPositionTable positions={positions} onClose={handleClose} />
          <FuturesAnalytics positions={positions} />
        </div>
        <div className="bg-white dark:bg-neutral-900 rounded-lg shadow p-4">
          <div className="font-semibold mb-2">AISEV Futures Price History</div>
          <Line data={mockPriceHistory} options={{ responsive: true, plugins: { legend: { display: false } } }} height={80} />
        </div>
      </div>
    </div>
  );
}