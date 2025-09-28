
import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Card from "../components/Card";
import { useTokenCreatorStore } from "../store/tokenCreatorStore";

export default function TokenCreator() {
  const { tokens, addToken } = useTokenCreatorStore();
  const [name, setName] = useState("");
  const [symbol, setSymbol] = useState("");
  const [supply, setSupply] = useState("");
  const [error, setError] = useState("");

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !symbol || !supply || isNaN(Number(supply)) || Number(supply) <= 0) {
      setError("Enter valid name, symbol, and supply");
      return;
    }
    setError("");
    addToken({ name, symbol, supply: Number(supply) });
    setName("");
    setSymbol("");
    setSupply("");
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-950">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card title="Create New Token">
            <form className="flex flex-col gap-4" onSubmit={handleCreate}>
              <input
                type="text"
                placeholder="Token Name"
                value={name}
                onChange={e => setName(e.target.value)}
                className="p-2 rounded border border-gray-700 bg-gray-900 text-white"
              />
              <input
                type="text"
                placeholder="Symbol"
                value={symbol}
                onChange={e => setSymbol(e.target.value)}
                className="p-2 rounded border border-gray-700 bg-gray-900 text-white"
              />
              <input
                type="number"
                placeholder="Initial Supply"
                value={supply}
                onChange={e => setSupply(e.target.value)}
                className="p-2 rounded border border-gray-700 bg-gray-900 text-white"
              />
              <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-4 py-2 rounded-xl transition-colors">Create Token</button>
              {error && <div className="text-red-400 text-xs">{error}</div>}
            </form>
          </Card>
          <Card title="My Tokens">
            <ul className="text-sm text-gray-200 space-y-1 max-h-64 overflow-y-auto pr-2">
              {tokens.map(token => (
                <li key={token.id} className="flex justify-between items-center">
                  <span>{token.name} ({token.symbol})</span>
                  <span className="text-xs text-cyan-400">{token.supply.toLocaleString()} supply</span>
                </li>
              ))}
            </ul>
          </Card>
        </main>
      </div>
    </div>
  );
}
