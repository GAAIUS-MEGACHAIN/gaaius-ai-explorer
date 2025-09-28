"use client";
import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from "chart.js";
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);


type OptionType = "Call" | "Put";
interface Option {
  symbol: string;
  type: OptionType;
  strike: number;
  expiry: string;
  price: number;
  iv: number;
  volume: number;
  openInterest: number;
}

interface Order {
  symbol: string;
  qty: number;
  side: "Buy" | "Sell";
  price: number;
  timestamp: string;
}

const mockOptionsChain: Option[] = [
  { symbol: "AISEV-2025-09-20-C-100", type: "Call", strike: 100, expiry: "2025-09-20", price: 12.5, iv: 0.32, volume: 120, openInterest: 500 },
  { symbol: "AISEV-2025-09-20-P-100", type: "Put", strike: 100, expiry: "2025-09-20", price: 10.2, iv: 0.34, volume: 90, openInterest: 400 },
  { symbol: "AISEV-2025-09-20-C-120", type: "Call", strike: 120, expiry: "2025-09-20", price: 7.8, iv: 0.29, volume: 80, openInterest: 300 },
  { symbol: "AISEV-2025-09-20-P-120", type: "Put", strike: 120, expiry: "2025-09-20", price: 15.1, iv: 0.36, volume: 60, openInterest: 200 },
  // ...more rows for realism
];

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

interface OptionOrderFormProps {
  selectedOption: Option;
  onOrder: (order: Order) => void;
  error: string;
}
function OptionOrderForm({ selectedOption, onOrder, error }: OptionOrderFormProps) {
  const [qty, setQty] = useState<number>(1);
  const [side, setSide] = useState<"Buy" | "Sell">("Buy");
  const [submitting, setSubmitting] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      // Simulate order placement
      await new Promise((res) => setTimeout(res, 800));
      onOrder({
        symbol: selectedOption.symbol,
        qty,
        side,
        price: selectedOption.price,
        timestamp: new Date().toISOString(),
      });
    } catch {
      // Error handled by parent
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="flex flex-col gap-2 p-4 border rounded-lg bg-white dark:bg-neutral-900 shadow" onSubmit={handleSubmit}>
      <div className="font-semibold">Order {selectedOption.symbol}</div>
      <div className="flex gap-2 items-center">
        <label>Side:</label>
        <select value={side} onChange={e => setSide(e.target.value as "Buy" | "Sell") } className="border rounded px-2 py-1">
          <option>Buy</option>
          <option>Sell</option>
        </select>
      </div>
      <div className="flex gap-2 items-center">
        <label>Qty:</label>
        <input type="number" min={1} value={qty} onChange={e => setQty(Number(e.target.value))} className="border rounded px-2 py-1 w-20" />
      </div>
      <div className="flex gap-2 items-center">
        <label>Price:</label>
        <span className="font-mono">{selectedOption.price}</span>
      </div>
      {error && <div className="text-red-500 text-xs">{error}</div>}
      <button type="submit" disabled={submitting} className="mt-2 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 disabled:opacity-60">
        {submitting ? "Placing..." : "Place Order"}
      </button>
    </form>
  );
}

interface OptionAnalyticsProps {
  option: Option | null;
}
function OptionAnalytics({ option }: OptionAnalyticsProps) {
  // Advanced analytics: Greeks, IV, payoff chart, etc.
  // Black-Scholes Greeks and payoff chart for European options
  // For demonstration, assume S0 = 100, r = 0.03, T = time to expiry in years
  if (!option) return null;
  const S0 = 100;
  const r = 0.03;
  const sigma = option.iv;
  const K = option.strike;
  const T = (() => {
    const expiry = new Date(option.expiry);
    const now = new Date();
    const diff = (expiry.getTime() - now.getTime()) / (365.25 * 24 * 3600 * 1000);
    return Math.max(diff, 1/365); // at least 1 day
  })();

  // Black-Scholes d1, d2
  function d1(S: number, K: number, r: number, sigma: number, T: number) {
    return (Math.log(S/K) + (r + 0.5*sigma*sigma)*T) / (sigma*Math.sqrt(T));
  }
  function d2(S: number, K: number, r: number, sigma: number, T: number) {
    return d1(S,K,r,sigma,T) - sigma*Math.sqrt(T);
  }
  function normCdf(x: number) {
    // Robust implementation of the error function (erf)
    function erf(z: number): number {
      // Abramowitz and Stegun formula 7.1.26
      // with maximal error of 1.5×10−7
      const t = 1 / (1 + 0.3275911 * Math.abs(z));
      const a1 = 0.254829592;
      const a2 = -0.284496736;
      const a3 = 1.421413741;
      const a4 = -1.453152027;
      const a5 = 1.061405429;
      const sign = z < 0 ? -1 : 1;
      const y = 1 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-z * z);
      return sign * y;
    }
    return 0.5 * (1 + erf(x/Math.SQRT2));
  }
  // Greeks
  const d_1 = d1(S0, K, r, sigma, T);
  const d_2 = d2(S0, K, r, sigma, T);
  // const Nd1 = normCdf(option.type === "Call" ? d_1 : -d_1);
  // const Nd2 = normCdf(option.type === "Call" ? d_2 : -d_2);
  const callDelta = normCdf(d_1);
  const putDelta = callDelta - 1;
  const gamma = Math.exp(-d_1*d_1/2)/(S0*sigma*Math.sqrt(2*Math.PI*T));
  const vega = S0 * Math.exp(-d_1*d_1/2) * Math.sqrt(T) / Math.sqrt(2*Math.PI);
  const theta = - (S0 * Math.exp(-d_1*d_1/2) * sigma) / (2 * Math.sqrt(2*Math.PI*T)) - r*K*Math.exp(-r*T)*normCdf(option.type === "Call" ? d_2 : -d_2);
  const rho = K*T*Math.exp(-r*T)*normCdf(option.type === "Call" ? d_2 : -d_2);

  // Payoff chart data
  const spotRange = Array.from({length: 41}, (_,i) => S0 - 40 + i*2);
  const payoff = spotRange.map(S => {
    if (option.type === "Call") return Math.max(S-K,0) - option.price;
    return Math.max(K-S,0) - option.price;
  });
  const chartData = {
    labels: spotRange,
    datasets: [
      {
        label: `${option.type} Payoff`,
        data: payoff,
        borderColor: option.type === "Call" ? "#22c55e" : "#f59e42",
        backgroundColor: "rgba(34,197,94,0.1)",
        tension: 0.2,
        fill: true,
      },
    ],
  };

  return (
    <div className="p-4 border rounded-lg bg-white dark:bg-neutral-900 shadow flex flex-col gap-2">
      <div className="font-semibold">Analytics for {option.symbol}</div>
      <div className="flex gap-4 flex-wrap">
        <div>Type: <span className="font-mono">{option.type}</span></div>
        <div>Strike: <span className="font-mono">{option.strike}</span></div>
        <div>Expiry: <span className="font-mono">{option.expiry}</span></div>
        <div>IV: <span className="font-mono">{(option.iv * 100).toFixed(2)}%</span></div>
        <div>Open Interest: <span className="font-mono">{option.openInterest}</span></div>
        <div>Volume: <span className="font-mono">{option.volume}</span></div>
      </div>
      <div className="mt-4">
        <div className="font-semibold mb-1">Payoff Profile</div>
        <div style={{width: "100%", maxWidth: 400}}>
          <Line data={chartData} options={{responsive:true, plugins:{legend:{display:false}}, scales:{x:{title:{display:true,text:"Spot Price"}},y:{title:{display:true,text:"Payoff"}}}}} height={120} />
        </div>
      </div>
      <div className="mt-4">
        <div className="font-semibold mb-1">Greeks (Black-Scholes)</div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs">
          <div>Delta: <span className="font-mono">{option.type === "Call" ? callDelta.toFixed(4) : putDelta.toFixed(4)}</span></div>
          <div>Gamma: <span className="font-mono">{gamma.toFixed(4)}</span></div>
          <div>Vega: <span className="font-mono">{vega.toFixed(2)}</span></div>
          <div>Theta: <span className="font-mono">{theta.toFixed(2)}</span></div>
          <div>Rho: <span className="font-mono">{rho.toFixed(2)}</span></div>
        </div>
      </div>
    </div>
  );
}

export default function OptionsTrading() {
  const [selectedOption, setSelectedOption] = useState<Option | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    // Could fetch real options chain from backend here
  }, []);

  const handleOrder = (order: Order) => {
    // Simulate error for demonstration
    if (order.qty > 1000) {
      setError("Order size too large for liquidity.");
      return;
    }
    setOrders((prev: Order[]) => [order, ...prev]);
    setError("");
  };

  return (
    <div className="min-h-screen w-full flex flex-col gap-8 p-6 sm:p-10 bg-neutral-50 dark:bg-neutral-950">
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">Options Trading</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Options Chain Table */}
        <div className="col-span-1 md:col-span-2">
          <div className="overflow-x-auto rounded-lg border bg-white dark:bg-neutral-900 shadow">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-neutral-100 dark:bg-neutral-800">
                  <th className="px-2 py-2">Symbol</th>
                  <th className="px-2 py-2">Type</th>
                  <th className="px-2 py-2">Strike</th>
                  <th className="px-2 py-2">Expiry</th>
                  <th className="px-2 py-2">Price</th>
                  <th className="px-2 py-2">IV</th>
                  <th className="px-2 py-2">Volume</th>
                  <th className="px-2 py-2">Open Int.</th>
                  <th className="px-2 py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {mockOptionsChain.map((opt) => (
                  <tr key={opt.symbol} className={selectedOption?.symbol === opt.symbol ? "bg-indigo-50 dark:bg-indigo-900" : "hover:bg-neutral-100 dark:hover:bg-neutral-800"}>
                    <td className="px-2 py-1 font-mono">{opt.symbol}</td>
                    <td className="px-2 py-1">{opt.type}</td>
                    <td className="px-2 py-1">{opt.strike}</td>
                    <td className="px-2 py-1">{opt.expiry}</td>
                    <td className="px-2 py-1">{opt.price}</td>
                    <td className="px-2 py-1">{(opt.iv * 100).toFixed(2)}%</td>
                    <td className="px-2 py-1">{opt.volume}</td>
                    <td className="px-2 py-1">{opt.openInterest}</td>
                    <td className="px-2 py-1">
                      <button className="bg-indigo-600 text-white px-2 py-1 rounded hover:bg-indigo-700 text-xs" onClick={() => setSelectedOption(opt)}>
                        Trade
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        {/* Order Form & Analytics */}
        <div className="flex flex-col gap-4">
          {selectedOption ? (
            <>
              <OptionOrderForm selectedOption={selectedOption} onOrder={handleOrder} error={error} />
              <OptionAnalytics option={selectedOption} />
            </>
          ) : (
            <div className="p-4 border rounded-lg bg-white dark:bg-neutral-900 shadow text-neutral-500">Select an option to trade</div>
          )}
        </div>
      </div>
      {/* Price History Chart */}
      <div className="bg-white dark:bg-neutral-900 rounded-lg shadow p-4 mt-8">
        <div className="font-semibold mb-2">AISEV Price History</div>
        <Line data={mockPriceHistory} options={{ responsive: true, plugins: { legend: { display: false } } }} height={80} />
      </div>
      {/* Order History */}
      <div className="bg-white dark:bg-neutral-900 rounded-lg shadow p-4 mt-8">
        <div className="font-semibold mb-2">Order History</div>
        {orders.length === 0 ? (
          <div className="text-neutral-500">No orders yet.</div>
        ) : (
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-neutral-100 dark:bg-neutral-800">
                <th className="px-2 py-2">Time</th>
                <th className="px-2 py-2">Symbol</th>
                <th className="px-2 py-2">Side</th>
                <th className="px-2 py-2">Qty</th>
                <th className="px-2 py-2">Price</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-indigo-50 dark:bg-indigo-900" : "hover:bg-neutral-100 dark:hover:bg-neutral-800"}>
                  <td className="px-2 py-1 font-mono">{new Date(o.timestamp).toLocaleString()}</td>
                  <td className="px-2 py-1 font-mono">{o.symbol}</td>
                  <td className="px-2 py-1">{o.side}</td>
                  <td className="px-2 py-1">{o.qty}</td>
                  <td className="px-2 py-1">{o.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}