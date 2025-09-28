"use client";
import React, { useState, useEffect } from "react";

// Mock tokens and chains for demonstration; in production, fetch from backend or config
const TOKENS = [
  { symbol: "AISEV", name: "AISEV Token", decimals: 18 },
  { symbol: "USDC", name: "USD Coin", decimals: 6 },
  { symbol: "ETH", name: "Ethereum", decimals: 18 },
  { symbol: "BTC", name: "Bitcoin", decimals: 8 },
];
const CHAINS = [
  { id: 1, name: "Ethereum Mainnet" },
  { id: 56, name: "Binance Smart Chain" },
  { id: 137, name: "Polygon" },
  { id: 42161, name: "Arbitrum" },
  { id: 43114, name: "Avalanche" },
];

// Utility for formatting numbers
function formatAmount(amount: string | number, decimals = 4) {
  if (!amount) return "0";
  return Number(amount).toLocaleString(undefined, { maximumFractionDigits: decimals });
}

// Transaction status types
type TxStatus = "idle" | "pending" | "success" | "error";

// Transaction history entry
interface TxHistoryEntry {
  id: string;
  type: "swap" | "bridge";
  fromToken: string;
  toToken: string;
  fromChain: string;
  toChain: string;
  amount: string;
  status: TxStatus;
  time: string;
  txHash?: string;
  error?: string;
}

// Main SwapBridge component
export default function SwapBridge() {
  // State for swap/bridge form
  const [mode, setMode] = useState<"swap" | "bridge">("swap");
  const [fromToken, setFromToken] = useState(TOKENS[0].symbol);
  const [toToken, setToToken] = useState(TOKENS[1].symbol);
  const [fromChain, setFromChain] = useState(CHAINS[0].id);
  const [toChain, setToChain] = useState(CHAINS[0].id);
  const [amount, setAmount] = useState("");
  const [slippage, setSlippage] = useState("0.5");
  const [fee, setFee] = useState("0.00");
  const [quote, setQuote] = useState("");
  const [status, setStatus] = useState<TxStatus>("idle");
  const [statusMsg, setStatusMsg] = useState("");
  const [txHistory, setTxHistory] = useState<TxHistoryEntry[]>([]);
  const [txHash, setTxHash] = useState<string | undefined>(undefined);
  const [error, setError] = useState("");
  const [isFetchingQuote, setIsFetchingQuote] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch quote and fee when relevant fields change
  useEffect(() => {
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      setQuote("");
      setFee("0.00");
      return;
    }
    setIsFetchingQuote(true);
    setError("");
    // Simulate backend API call for quote/fee
    setTimeout(() => {
      // In production, call backend API with params
      const amt = Number(amount);
      const feeVal = Math.max(0.001 * amt, 0.01).toFixed(4);
      setFee(feeVal);
      setQuote((amt - Number(feeVal)).toFixed(4));
      setIsFetchingQuote(false);
    }, 400);
  }, [amount, fromToken, toToken, fromChain, toChain, mode]);

  // Handle swap/bridge action
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setStatus("pending");
    setStatusMsg(`${mode === "swap" ? "Swapping" : "Bridging"} ${amount} ${fromToken}...`);
    setIsSubmitting(true);
    setTxHash(undefined);
    try {
      // Simulate backend API call
      await new Promise((res) => setTimeout(res, 1200));
      // In production, call backend API and get txHash
      const fakeTxHash = `0x${Math.random().toString(16).slice(2, 18)}`;
      setStatus("success");
      setStatusMsg(`${mode === "swap" ? "Swap" : "Bridge"} successful!`);
      setTxHash(fakeTxHash);
      // Add to tx history
      setTxHistory(prev => [
        {
          id: `TX${Date.now()}`,
          type: mode,
          fromToken,
          toToken,
          fromChain: CHAINS.find(c => c.id === fromChain)?.name || "",
          toChain: CHAINS.find(c => c.id === toChain)?.name || "",
          amount,
          status: "success",
          time: new Date().toLocaleString(),
          txHash: fakeTxHash,
        },
        ...prev,
      ]);
      setAmount("");
    } catch (e: unknown) {
      let errMsg = "Unknown error";
      if (typeof e === "object" && e && "message" in e && typeof (e as { message?: unknown }).message === "string") {
        errMsg = (e as { message: string }).message;
      }
      setStatus("error");
      setStatusMsg("Transaction failed");
      setError(errMsg);
      setTxHistory(prev => [
        {
          id: `TX${Date.now()}`,
          type: mode,
          fromToken,
          toToken,
          fromChain: CHAINS.find(c => c.id === fromChain)?.name || "",
          toChain: CHAINS.find(c => c.id === toChain)?.name || "",
          amount,
          status: "error",
          time: new Date().toLocaleString(),
          error: errMsg,
        },
        ...prev,
      ]);
    } finally {
      setIsSubmitting(false);
    }
  }

  // Swap tokens/chains
  function handleReverse() {
    setFromToken(toToken);
    setToToken(fromToken);
    if (mode === "bridge") {
      setFromChain(toChain);
      setToChain(fromChain);
    }
    setQuote("");
    setFee("0.00");
    setError("");
  }

  // UI
  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white dark:bg-neutral-900 rounded-lg shadow flex flex-col gap-8">
      <h2 className="text-2xl font-bold mb-2 text-neutral-900 dark:text-white">Swap & Bridge</h2>
      <div className="flex gap-4 mb-4">
        <button
          className={`px-4 py-2 rounded-lg font-semibold ${mode === "swap" ? "bg-blue-600 text-white" : "bg-neutral-200 dark:bg-neutral-800 text-neutral-900 dark:text-white"}`}
          onClick={() => setMode("swap")}
        >Swap</button>
        <button
          className={`px-4 py-2 rounded-lg font-semibold ${mode === "bridge" ? "bg-blue-600 text-white" : "bg-neutral-200 dark:bg-neutral-800 text-neutral-900 dark:text-white"}`}
          onClick={() => setMode("bridge")}
        >Bridge</button>
      </div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 flex flex-col gap-2">
            <label className="font-semibold">From Token</label>
            <select className="p-2 rounded border" value={fromToken} onChange={e => setFromToken(e.target.value)}>
              {TOKENS.map(t => (
                <option key={t.symbol} value={t.symbol}>{t.name} ({t.symbol})</option>
              ))}
            </select>
          </div>
          <div className="flex-1 flex flex-col gap-2">
            <label className="font-semibold">To Token</label>
            <select className="p-2 rounded border" value={toToken} onChange={e => setToToken(e.target.value)}>
              {TOKENS.filter(t => t.symbol !== fromToken).map(t => (
                <option key={t.symbol} value={t.symbol}>{t.name} ({t.symbol})</option>
              ))}
            </select>
          </div>
        </div>
        {mode === "bridge" && (
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 flex flex-col gap-2">
              <label className="font-semibold">From Chain</label>
              <select className="p-2 rounded border" value={fromChain} onChange={e => setFromChain(Number(e.target.value))}>
                {CHAINS.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
            <div className="flex-1 flex flex-col gap-2">
              <label className="font-semibold">To Chain</label>
              <select className="p-2 rounded border" value={toChain} onChange={e => setToChain(Number(e.target.value))}>
                {CHAINS.filter(c => c.id !== fromChain).map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>
        )}
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 flex flex-col gap-2">
            <label className="font-semibold">Amount</label>
            <input
              type="number"
              className="p-2 rounded border"
              min="0"
              step="any"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="0.00"
              required
            />
          </div>
          <button
            type="button"
            className="px-3 py-2 rounded-lg bg-neutral-200 dark:bg-neutral-800 text-neutral-900 dark:text-white font-semibold mt-6"
            onClick={handleReverse}
            title="Reverse tokens/chains"
          >⇅</button>
        </div>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 flex flex-col gap-2">
            <label className="font-semibold">Slippage Tolerance (%)</label>
            <input
              type="number"
              className="p-2 rounded border"
              min="0"
              step="0.1"
              value={slippage}
              onChange={e => setSlippage(e.target.value)}
              required
            />
          </div>
          <div className="flex-1 flex flex-col gap-2">
            <label className="font-semibold">Estimated Fee</label>
            <div className="p-2 rounded border bg-neutral-100 dark:bg-neutral-800">{isFetchingQuote ? "..." : `${fee} ${fromToken}`}</div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 flex flex-col gap-2">
            <label className="font-semibold">You Receive (est.)</label>
            <div className="p-2 rounded border bg-neutral-100 dark:bg-neutral-800">{isFetchingQuote ? "..." : `${quote} ${toToken}`}</div>
          </div>
        </div>
        {error && <div className="text-red-600 font-semibold">{error}</div>}
        <button
          type="submit"
          className={`w-full py-3 rounded-lg font-bold text-lg ${isSubmitting ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700 text-white"}`}
          disabled={isSubmitting || !amount || Number(amount) <= 0 || isFetchingQuote}
        >{isSubmitting ? (mode === "swap" ? "Swapping..." : "Bridging...") : (mode === "swap" ? "Swap" : "Bridge")}</button>
      </form>
      <div className="mt-8">
        <h3 className="font-bold mb-2 text-lg">Transaction Status</h3>
        {status === "idle" && <div className="text-neutral-600">No transaction in progress.</div>}
        {status === "pending" && <div className="text-yellow-600">{statusMsg}</div>}
        {status === "success" && (
          <div className="text-green-600">
            {statusMsg} {txHash && <span className="ml-2">Tx Hash: <span className="font-mono">{txHash}</span></span>}
          </div>
        )}
        {status === "error" && <div className="text-red-600">{statusMsg} {error && <span className="ml-2">Error: {error}</span>}</div>}
      </div>
      <div className="mt-8">
        <h3 className="font-bold mb-2 text-lg">Transaction History</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full text-xs border">
            <thead>
              <tr className="bg-neutral-100 dark:bg-neutral-800">
                <th className="p-2">Type</th>
                <th className="p-2">From</th>
                <th className="p-2">To</th>
                <th className="p-2">Amount</th>
                <th className="p-2">Status</th>
                <th className="p-2">Time</th>
                <th className="p-2">Tx Hash</th>
                <th className="p-2">Error</th>
              </tr>
            </thead>
            <tbody>
              {txHistory.length === 0 && (
                <tr><td colSpan={8} className="text-center p-2">No transactions yet.</td></tr>
              )}
              {txHistory.map(tx => (
                <tr key={tx.id} className={tx.status === "success" ? "bg-green-50" : tx.status === "error" ? "bg-red-50" : ""}>
                  <td className="p-2 font-mono">{tx.type}</td>
                  <td className="p-2">{tx.fromToken} ({tx.fromChain})</td>
                  <td className="p-2">{tx.toToken} ({tx.toChain})</td>
                  <td className="p-2">{formatAmount(tx.amount)}</td>
                  <td className="p-2">{tx.status}</td>
                  <td className="p-2">{tx.time}</td>
                  <td className="p-2 font-mono">{tx.txHash || "-"}</td>
                  <td className="p-2 text-red-600">{tx.error || "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="mt-8 text-xs text-neutral-500 dark:text-neutral-400">
        <div>All swaps and bridges are routed through the most efficient protocol available. Slippage and fees are estimated. For production, integrate with backend swap/bridge APIs and on-chain routers. This UI is fully extensible for future protocols and cross-chain support.</div>
      </div>
    </div>
  );
}