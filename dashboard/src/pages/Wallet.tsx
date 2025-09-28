
import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Card from "../components/Card";
import { useWalletStore } from "../store/walletStore";

export default function Wallet() {
  const { balance, address, transactions, send, receive } = useWalletStore();
  const [amount, setAmount] = useState("");
  const [action, setAction] = useState<"send" | "receive">("send");
  const [error, setError] = useState("");

  const handleAction = () => {
    const amt = parseFloat(amount);
    if (isNaN(amt) || amt <= 0) {
      setError("Enter a valid amount");
      return;
    }
    setError("");
    if (action === "send") {
      if (amt > balance) {
        setError("Insufficient balance");
        return;
      }
      send(amt);
    } else {
      receive(amt);
    }
    setAmount("");
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-950">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card title="Wallet Overview" className="col-span-2">
            <div className="flex flex-col gap-2">
              <span className="text-gray-400 text-xs">Address</span>
              <span className="font-mono text-cyan-400 text-sm mb-2">{address}</span>
              <span className="text-lg font-semibold text-white">Balance</span>
              <span className="text-3xl font-bold text-blue-400 mb-4">{balance.toLocaleString(undefined, { maximumFractionDigits: 5 })} AISEV</span>
              <div className="flex gap-2 mb-2">
                <input
                  type="number"
                  min="0"
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  placeholder="Amount"
                  className="px-3 py-2 rounded-lg border border-gray-700 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
                <button
                  className={`px-4 py-2 rounded-xl font-semibold transition-colors ${action === "send" ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-700 text-white hover:bg-gray-800"}`}
                  onClick={() => { setAction("send"); handleAction(); }}
                  aria-label="Send AISEV"
                >
                  Send
                </button>
                <button
                  className={`px-4 py-2 rounded-xl font-semibold transition-colors ${action === "receive" ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-700 text-white hover:bg-gray-800"}`}
                  onClick={() => { setAction("receive"); handleAction(); }}
                  aria-label="Receive AISEV"
                >
                  Receive
                </button>
              </div>
              {error && <div className="text-red-400 text-xs mb-2">{error}</div>}
            </div>
            <div className="mt-6">
              <h3 className="text-sm text-gray-400 mb-2">Transaction History</h3>
              <ul className="space-y-2 max-h-64 overflow-y-auto pr-2">
                {transactions.length === 0 && (
                  <li className="text-gray-500">No transactions yet.</li>
                )}
                {transactions.map(tx => (
                  <li
                    key={tx.id}
                    className={`flex justify-between items-center text-gray-300 px-2 py-1 rounded-lg ${tx.type === "Received" ? "bg-green-900/20" : "bg-red-900/20"}`}
                  >
                    <span className="font-medium">
                      {tx.type} <span className="text-xs text-gray-500">({tx.time})</span>
                    </span>
                    <span className="font-mono">{tx.amount}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </main>
      </div>
    </div>
  );
}
