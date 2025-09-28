
import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Card from "../components/Card";
import { useExplorerStore } from "../store/explorerStore";

export default function Explorer() {
  const { blocks, transactions, addBlock, addTransaction } = useExplorerStore();
  const [blockHash, setBlockHash] = useState("");
  const [txHash, setTxHash] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");

  const handleAddBlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blockHash) {
      setError("Enter block hash");
      return;
    }
    setError("");
    addBlock({ hash: blockHash, time: new Date().toISOString(), txCount: Math.floor(Math.random() * 10) + 1 });
    setBlockHash("");
  };

  const handleAddTx = (e: React.FormEvent) => {
    e.preventDefault();
    if (!txHash || !from || !to || !amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      setError("Enter valid transaction details");
      return;
    }
    setError("");
    addTransaction({ hash: txHash, from, to, amount: Number(amount), time: new Date().toISOString() });
    setTxHash("");
    setFrom("");
    setTo("");
    setAmount("");
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-950">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card title="Blockchain Explorer">
            <form className="flex flex-col gap-4" onSubmit={handleAddBlock}>
              <input
                type="text"
                placeholder="Block Hash"
                value={blockHash}
                onChange={e => setBlockHash(e.target.value)}
                className="p-2 rounded border border-gray-700 bg-gray-900 text-white"
              />
              <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-4 py-2 rounded-xl transition-colors">Add Block</button>
            </form>
            <form className="flex flex-col gap-2 mt-6" onSubmit={handleAddTx}>
              <input
                type="text"
                placeholder="Tx Hash"
                value={txHash}
                onChange={e => setTxHash(e.target.value)}
                className="p-2 rounded border border-gray-700 bg-gray-900 text-white"
              />
              <input
                type="text"
                placeholder="From"
                value={from}
                onChange={e => setFrom(e.target.value)}
                className="p-2 rounded border border-gray-700 bg-gray-900 text-white"
              />
              <input
                type="text"
                placeholder="To"
                value={to}
                onChange={e => setTo(e.target.value)}
                className="p-2 rounded border border-gray-700 bg-gray-900 text-white"
              />
              <input
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                className="p-2 rounded border border-gray-700 bg-gray-900 text-white"
              />
              <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-4 py-2 rounded-xl transition-colors">Add Transaction</button>
            </form>
            {error && <div className="text-red-400 text-xs mt-2">{error}</div>}
          </Card>
          <Card title="Latest Blocks">
            <ul className="text-sm text-gray-200 space-y-1 max-h-64 overflow-y-auto pr-2">
              {blocks.map(block => (
                <li key={block.id} className="flex justify-between items-center">
                  <span>#{block.id} {block.hash.slice(0, 10)}...</span>
                  <span className="text-xs text-cyan-400">{block.txCount} txs</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card title="Recent Transactions">
            <ul className="text-sm text-gray-200 space-y-1 max-h-64 overflow-y-auto pr-2">
              {transactions.map(tx => (
                <li key={tx.id} className="flex justify-between items-center">
                  <span>{tx.hash.slice(0, 10)}...</span>
                  <span className="text-xs text-cyan-400">{tx.amount} AISEV</span>
                </li>
              ))}
            </ul>
          </Card>
        </main>
      </div>
    </div>
  );
}
