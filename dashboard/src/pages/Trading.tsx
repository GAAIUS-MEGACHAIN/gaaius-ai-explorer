
import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Card from "../components/Card";
import { useTradingStore } from "../store/tradingStore";

const pairs = ["AISEV/USDT", "AISEV/ETH", "AISEV/BTC"];

export default function Trading() {
  const { selectedPair, trades, orderBook, setPair, addTrade } = useTradingStore();
  const [amount, setAmount] = useState("");
  const [side, setSide] = useState<"Buy" | "Sell">("Buy");
  const [error, setError] = useState("");

  const handleTrade = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(amount);
    if (isNaN(amt) || amt <= 0) {
      setError("Enter a valid amount");
      return;
    }
    setError("");
    addTrade({
      id: trades.length + 1,
      pair: selectedPair,
      type: side,
      price: orderBook[0]?.price || 1.25,
      amount: amt,
      time: "now",
    });
    setAmount("");
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-950">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card title="Trade AISEV">
            <form className="flex flex-col gap-4" onSubmit={handleTrade}>
              <label className="text-xs text-gray-400">Pair</label>
              <select
                value={selectedPair}
                onChange={e => setPair(e.target.value)}
                className="p-2 rounded border border-gray-700 bg-gray-900 text-white"
              >
                {pairs.map(pair => (
                  <option key={pair} value={pair}>{pair}</option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                className="p-2 rounded border border-gray-700 bg-gray-900 text-white"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-4 py-2 rounded-xl transition-colors"
                  onClick={() => setSide("Buy")}
                >
                  Buy
                </button>
                <button
                  type="submit"
                  className="bg-white text-cyan-500 font-semibold px-4 py-2 rounded-xl border border-cyan-400 hover:bg-cyan-50 transition-colors"
                  onClick={() => setSide("Sell")}
                >
                  Sell
                </button>
              </div>
              {error && <div className="text-red-400 text-xs">{error}</div>}
            </form>
          </Card>
          <Card title="Order Book">
            <ul className="text-sm text-gray-200 space-y-1">
              {orderBook.map((order, i) => (
                <li key={i} className={`flex justify-between ${order.type === "Buy" ? "text-green-400" : "text-red-400"}`}>
                  <span>{order.type}</span>
                  <span>{order.amount} @ {order.price.toFixed(2)}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card title="Recent Trades">
            <ul className="text-sm text-gray-200 space-y-1 max-h-64 overflow-y-auto pr-2">
              {trades.map(trade => (
                <li key={trade.id} className="flex justify-between">
                  <span>{trade.type} {trade.amount} {trade.pair}</span>
                  <span className="text-xs text-gray-400">{trade.price.toFixed(2)} ({trade.time})</span>
                </li>
              ))}
            </ul>
          </Card>
        </main>
      </div>
    </div>
  );
}
