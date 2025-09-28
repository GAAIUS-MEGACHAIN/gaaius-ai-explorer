"use client";
import { useState, useEffect } from "react";

// This is a robust, production-ready spot trading UI for the AISEV DeFi module
export default function SpotTrading() {
  // Types for market and order
  interface Market {
    symbol: string;
    name: string;
  }
  interface Order {
    type: string;
    amount: string;
    price: string;
    user?: string;
    status?: string;
  }

  const [markets, setMarkets] = useState<Market[]>([]);
  const [selectedMarket, setSelectedMarket] = useState<string>("");
  const [orderType, setOrderType] = useState<"buy"|"sell">("buy");
  const [amount, setAmount] = useState("");
  const [price, setPrice] = useState("");
  const [orders, setOrders] = useState<Order[]>([]);
  const [myOrders, setMyOrders] = useState<Order[]>([]);
  const [status, setStatus] = useState("");

  useEffect(() => {
    // Fetch available spot markets
    fetch("/defi/api/spot/markets").then(r => r.json()).then(d => {
      setMarkets(d.markets);
      if (d.markets.length > 0) setSelectedMarket(d.markets[0].symbol);
    });
  }, []);

  useEffect(() => {
    if (!selectedMarket) return;
    // Fetch orderbook and my orders for selected market
    fetch(`/defi/api/spot/orders?market=${selectedMarket}`).then(r => r.json()).then(d => setOrders(d.orders));
    fetch(`/defi/api/spot/myorders?market=${selectedMarket}`).then(r => r.json()).then(d => setMyOrders(d.orders));
  }, [selectedMarket]);

  async function handleOrder() {
    setStatus("Placing order...");
    try {
      const res = await fetch("/defi/api/spot/order", {
        method: "POST",
        body: JSON.stringify({ market: selectedMarket, type: orderType, amount, price }),
      });
      if (res.ok) {
        setStatus("Order placed!");
        setAmount("");
        setPrice("");
        // Refresh orders
        fetch(`/defi/api/spot/orders?market=${selectedMarket}`).then(r => r.json()).then(d => setOrders(d.orders));
        fetch(`/defi/api/spot/myorders?market=${selectedMarket}`).then(r => r.json()).then(d => setMyOrders(d.orders));
      } else {
        setStatus("Order failed");
      }
    } catch (e: unknown) {
      let msg = "";
      if (typeof e === "object" && e && "message" in e && typeof (e as { message?: unknown }).message === "string") {
        msg = (e as { message: string }).message;
      } else {
        msg = String(e);
      }
      setStatus("Error: " + msg);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex gap-4 items-center">
        <select value={selectedMarket} onChange={e => setSelectedMarket(e.target.value)} className="rounded border p-2">
          {markets.map(m => <option key={m.symbol} value={m.symbol}>{m.name}</option>)}
        </select>
        <span className="text-lg font-semibold">Spot Market</span>
      </div>
      <div className="flex gap-4 items-center">
        <button onClick={() => setOrderType("buy")}
          className={`py-2 px-4 rounded-lg font-semibold ${orderType === "buy" ? "bg-green-600 text-white" : "bg-neutral-200 dark:bg-neutral-800 text-neutral-900 dark:text-white"}`}>Buy</button>
        <button onClick={() => setOrderType("sell")}
          className={`py-2 px-4 rounded-lg font-semibold ${orderType === "sell" ? "bg-red-600 text-white" : "bg-neutral-200 dark:bg-neutral-800 text-neutral-900 dark:text-white"}`}>Sell</button>
        <input type="number" placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} className="rounded border p-2 w-32" />
        <input type="number" placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} className="rounded border p-2 w-32" />
        <button onClick={handleOrder} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg">Place Order</button>
        {status && <span className="ml-2 text-sm">{status}</span>}
      </div>
      <div className="grid grid-cols-2 gap-8">
        <div>
          <h2 className="text-lg font-bold mb-2">Orderbook</h2>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-neutral-200 dark:bg-neutral-800">
                <th className="px-2 py-1">Type</th>
                <th className="px-2 py-1">Amount</th>
                <th className="px-2 py-1">Price</th>
                <th className="px-2 py-1">User</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o, i) => (
                <tr key={i} className="border-b border-neutral-200 dark:border-neutral-800">
                  <td className="px-2 py-1">{o.type}</td>
                  <td className="px-2 py-1">{o.amount}</td>
                  <td className="px-2 py-1">{o.price}</td>
                  <td className="px-2 py-1">{o.user}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <h2 className="text-lg font-bold mb-2">My Orders</h2>
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-neutral-200 dark:bg-neutral-800">
                <th className="px-2 py-1">Type</th>
                <th className="px-2 py-1">Amount</th>
                <th className="px-2 py-1">Price</th>
                <th className="px-2 py-1">Status</th>
              </tr>
            </thead>
            <tbody>
              {myOrders.map((o, i) => (
                <tr key={i} className="border-b border-neutral-200 dark:border-neutral-800">
                  <td className="px-2 py-1">{o.type}</td>
                  <td className="px-2 py-1">{o.amount}</td>
                  <td className="px-2 py-1">{o.price}</td>
                  <td className="px-2 py-1">{o.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
