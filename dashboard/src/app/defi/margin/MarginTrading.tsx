"use client";
import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from "chart.js";
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

type PositionSide = "Long" | "Short";
interface MarginPosition {
  id: string;
  symbol: string;
  side: PositionSide;
  size: number;
  entryPrice: number;
  leverage: number;
  liquidationPrice: number;
  pnl: number;
  openedAt: string;
  closedAt?: string;
}

interface MarginOrder {
  symbol: string;
  side: PositionSide;
  size: number;
  leverage: number;
  price: number;
  timestamp: string;
}

const mockSymbols = ["AISEV", "BTC", "ETH"];
const mockPriceHistory = {
  labels: ["2025-08-01", "2025-08-08", "2025-08-15", "2025-08-22", "2025-08-26"],
  datasets: [
    {
      label: "AISEV Price",
      data: [98, 102, 105, 110, 108],
      borderColor: "#6366f1",
      backgroundColor: "rgba(99,102,241,0.2)",
      tension: 0.3,
    },
  ],
};

function LeverageSlider({ leverage, setLeverage }: { leverage: number; setLeverage: (l: number) => void }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="font-semibold">Leverage: <span className="font-mono">{leverage}x</span></label>
      <input type="range" min={1} max={20} value={leverage} onChange={e => setLeverage(Number(e.target.value))} className="w-full" />
    </div>
  );
}

function MarginOrderForm({ onOrder, error }: { onOrder: (order: MarginOrder) => void; error: string }) {
  const [symbol, setSymbol] = useState<string>(mockSymbols[0]);
  const [side, setSide] = useState<PositionSide>("Long");
  const [size, setSize] = useState<number>(1);
  const [leverage, setLeverage] = useState<number>(5);
  const [price, setPrice] = useState<number>(108);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await new Promise((res) => setTimeout(res, 800));
      onOrder({
        symbol,
        side,
        size,
        leverage,
        price,
        timestamp: new Date().toISOString(),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="flex flex-col gap-2 p-4 border rounded-lg bg-white dark:bg-neutral-900 shadow" onSubmit={handleSubmit}>
      <div className="font-semibold">Open Margin Position</div>
      <div className="flex gap-2 items-center">
        <label>Symbol:</label>
        <select value={symbol} onChange={e => setSymbol(e.target.value)} className="border rounded px-2 py-1">
          {mockSymbols.map(s => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="flex gap-2 items-center">
        <label>Side:</label>
        <select value={side} onChange={e => setSide(e.target.value as PositionSide)} className="border rounded px-2 py-1">
          <option>Long</option>
          <option>Short</option>
        </select>
      </div>
      <div className="flex gap-2 items-center">
        <label>Size:</label>
        <input type="number" min={1} value={size} onChange={e => setSize(Number(e.target.value))} className="border rounded px-2 py-1 w-20" />
      </div>
      <LeverageSlider leverage={leverage} setLeverage={setLeverage} />
      <div className="flex gap-2 items-center">
        <label>Entry Price:</label>
        <input type="number" min={1} value={price} onChange={e => setPrice(Number(e.target.value))} className="border rounded px-2 py-1 w-24" />
      </div>
      {error && <div className="text-red-500 text-xs">{error}</div>}
      <button type="submit" disabled={submitting} className="mt-2 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 disabled:opacity-60">
        {submitting ? "Opening..." : "Open Position"}
      </button>
    </form>
  );
}

function PositionTable({ positions, onClose }: { positions: MarginPosition[]; onClose: (id: string) => void }) {
  return (
    <div className="overflow-x-auto rounded-lg border bg-white dark:bg-neutral-900 shadow mt-4">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-neutral-100 dark:bg-neutral-800">
            <th className="px-2 py-2">ID</th>
            <th className="px-2 py-2">Symbol</th>
            <th className="px-2 py-2">Side</th>
            <th className="px-2 py-2">Size</th>
            <th className="px-2 py-2">Leverage</th>
            <th className="px-2 py-2">Entry</th>
            <th className="px-2 py-2">Liq. Price</th>
            <th className="px-2 py-2">PnL</th>
            <th className="px-2 py-2">Opened</th>
            <th className="px-2 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {positions.map(pos => (
            <tr key={pos.id} className={pos.pnl < 0 ? "bg-red-50 dark:bg-red-900" : "bg-green-50 dark:bg-green-900"}>
              <td className="px-2 py-1 font-mono">{pos.id}</td>
              <td className="px-2 py-1">{pos.symbol}</td>
              <td className="px-2 py-1">{pos.side}</td>
              <td className="px-2 py-1">{pos.size}</td>
              <td className="px-2 py-1">{pos.leverage}x</td>
              <td className="px-2 py-1">{pos.entryPrice}</td>
              <td className="px-2 py-1">{pos.liquidationPrice}</td>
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

function RiskMetrics({ positions }: { positions: MarginPosition[] }) {
  // Calculate total exposure, margin used, risk, etc.
  const totalExposure = positions.reduce((sum, p) => sum + p.size * p.entryPrice, 0);
  const totalMargin = positions.reduce((sum, p) => sum + (p.size * p.entryPrice) / p.leverage, 0);
  const avgLeverage = positions.length ? (positions.reduce((sum, p) => sum + p.leverage, 0) / positions.length).toFixed(2) : "-";
  return (
    <div className="p-4 border rounded-lg bg-white dark:bg-neutral-900 shadow flex flex-col gap-2 mt-4">
      <div className="font-semibold">Risk Metrics</div>
      <div>Total Exposure: <span className="font-mono">{totalExposure.toFixed(2)}</span></div>
      <div>Total Margin Used: <span className="font-mono">{totalMargin.toFixed(2)}</span></div>
      <div>Average Leverage: <span className="font-mono">{avgLeverage}</span></div>
      <div className="text-xs text-neutral-500">(Advanced risk metrics, VaR, liquidation risk coming soon)</div>
    </div>
  );
}

export default function MarginTrading() {
  const [positions, setPositions] = useState<MarginPosition[]>([]);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    // Could fetch open positions from backend here
  }, []);

  const handleOrder = (order: MarginOrder) => {
    if (order.size > 1000) {
      setError("Order size too large for margin.");
      return;
    }
    // Simulate position opening
    const id = `POS${positions.length + 1}`;
    const liqPrice = order.side === "Long"
      ? order.price - (order.price / order.leverage) * 0.8
      : order.price + (order.price / order.leverage) * 0.8;
    const newPos: MarginPosition = {
      id,
      symbol: order.symbol,
      side: order.side,
      size: order.size,
      entryPrice: order.price,
      leverage: order.leverage,
      liquidationPrice: Number(liqPrice.toFixed(2)),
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
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">Margin Trading</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="col-span-1 md:col-span-2 flex flex-col gap-4">
          <MarginOrderForm onOrder={handleOrder} error={error} />
          <PositionTable positions={positions} onClose={handleClose} />
          <RiskMetrics positions={positions} />
        </div>
        <div className="bg-white dark:bg-neutral-900 rounded-lg shadow p-4">
          <div className="font-semibold mb-2">AISEV Price History</div>
          <Line data={mockPriceHistory} options={{ responsive: true, plugins: { legend: { display: false } } }} height={80} />
        </div>
      </div>
    </div>
  );
}