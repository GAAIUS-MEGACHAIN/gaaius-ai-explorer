"use client";
import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from "chart.js";
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

type Token = "AISEV" | "BTC" | "ETH";

interface StakingPool {
  id: string;
  token: Token;
  apy: number;
  totalStaked: number;
  minStake: number;
  lockupDays: number;
}

interface Stake {
  id: string;
  pool: StakingPool;
  amount: number;
  stakedAt: string;
  unlockAt: string;
  status: "Active" | "Unstaked";
}

interface LendingMarket {
  id: string;
  token: Token;
  supplyApy: number;
  borrowApy: number;
  totalSupplied: number;
  totalBorrowed: number;
}

interface LendingPosition {
  id: string;
  market: LendingMarket;
  amount: number;
  type: "Supply" | "Borrow";
  openedAt: string;
  status: "Open" | "Closed";
}

const mockPools: StakingPool[] = [
  { id: "1", token: "AISEV", apy: 0.12, totalStaked: 100000, minStake: 100, lockupDays: 30 },
  { id: "2", token: "BTC", apy: 0.05, totalStaked: 50, minStake: 0.01, lockupDays: 60 },
  { id: "3", token: "ETH", apy: 0.07, totalStaked: 200, minStake: 0.1, lockupDays: 45 },
];

const mockMarkets: LendingMarket[] = [
  { id: "1", token: "AISEV", supplyApy: 0.09, borrowApy: 0.15, totalSupplied: 80000, totalBorrowed: 20000 },
  { id: "2", token: "BTC", supplyApy: 0.03, borrowApy: 0.08, totalSupplied: 30, totalBorrowed: 10 },
  { id: "3", token: "ETH", supplyApy: 0.04, borrowApy: 0.10, totalSupplied: 100, totalBorrowed: 40 },
];

const mockStakingHistory = {
  labels: ["2025-08-01", "2025-08-08", "2025-08-15", "2025-08-22", "2025-08-26"],
  datasets: [
    {
      label: "Total Staked (AISEV)",
      data: [90000, 95000, 98000, 100000, 102000],
      borderColor: "#6366f1",
      backgroundColor: "rgba(99,102,241,0.2)",
      tension: 0.3,
    },
  ],
};

function StakingPoolTable({ pools, onSelect }: { pools: StakingPool[]; onSelect: (pool: StakingPool) => void }) {
  return (
    <div className="overflow-x-auto rounded-lg border bg-white dark:bg-neutral-900 shadow mt-4">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-neutral-100 dark:bg-neutral-800">
            <th className="px-2 py-2">Token</th>
            <th className="px-2 py-2">APY</th>
            <th className="px-2 py-2">Total Staked</th>
            <th className="px-2 py-2">Min Stake</th>
            <th className="px-2 py-2">Lockup</th>
            <th className="px-2 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {pools.map(pool => (
            <tr key={pool.id} className="hover:bg-neutral-100 dark:hover:bg-neutral-800">
              <td className="px-2 py-1">{pool.token}</td>
              <td className="px-2 py-1">{(pool.apy * 100).toFixed(2)}%</td>
              <td className="px-2 py-1">{pool.totalStaked}</td>
              <td className="px-2 py-1">{pool.minStake}</td>
              <td className="px-2 py-1">{pool.lockupDays} days</td>
              <td className="px-2 py-1">
                <button className="bg-indigo-600 text-white px-2 py-1 rounded hover:bg-indigo-700 text-xs" onClick={() => onSelect(pool)}>
                  Stake
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StakeForm({ pool, onStake, error }: { pool: StakingPool; onStake: (amount: number) => void; error: string }) {
  const [amount, setAmount] = useState<number>(pool.minStake);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await new Promise((res) => setTimeout(res, 800));
      onStake(amount);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="flex flex-col gap-2 p-4 border rounded-lg bg-white dark:bg-neutral-900 shadow" onSubmit={handleSubmit}>
      <div className="font-semibold">Stake {pool.token}</div>
      <div className="flex gap-2 items-center">
        <label>Amount:</label>
        <input type="number" min={pool.minStake} value={amount} onChange={e => setAmount(Number(e.target.value))} className="border rounded px-2 py-1 w-24" />
      </div>
      <div>APY: <span className="font-mono">{(pool.apy * 100).toFixed(2)}%</span></div>
      <div>Lockup: <span className="font-mono">{pool.lockupDays} days</span></div>
      {error && <div className="text-red-500 text-xs">{error}</div>}
      <button type="submit" disabled={submitting} className="mt-2 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 disabled:opacity-60">
        {submitting ? "Staking..." : "Stake"}
      </button>
    </form>
  );
}

function StakeTable({ stakes, onUnstake }: { stakes: Stake[]; onUnstake: (id: string) => void }) {
  return (
    <div className="overflow-x-auto rounded-lg border bg-white dark:bg-neutral-900 shadow mt-4">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-neutral-100 dark:bg-neutral-800">
            <th className="px-2 py-2">Token</th>
            <th className="px-2 py-2">Amount</th>
            <th className="px-2 py-2">Staked At</th>
            <th className="px-2 py-2">Unlock At</th>
            <th className="px-2 py-2">Status</th>
            <th className="px-2 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {stakes.map(stake => (
            <tr key={stake.id} className={stake.status === "Active" ? "bg-green-50 dark:bg-green-900" : "bg-neutral-100 dark:bg-neutral-800"}>
              <td className="px-2 py-1">{stake.pool.token}</td>
              <td className="px-2 py-1">{stake.amount}</td>
              <td className="px-2 py-1 font-mono">{new Date(stake.stakedAt).toLocaleString()}</td>
              <td className="px-2 py-1 font-mono">{new Date(stake.unlockAt).toLocaleString()}</td>
              <td className="px-2 py-1">{stake.status}</td>
              <td className="px-2 py-1">
                {stake.status === "Active" && <button className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700 text-xs" onClick={() => onUnstake(stake.id)}>Unstake</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LendingMarketTable({ markets, onSelect }: { markets: LendingMarket[]; onSelect: (market: LendingMarket) => void }) {
  return (
    <div className="overflow-x-auto rounded-lg border bg-white dark:bg-neutral-900 shadow mt-4">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-neutral-100 dark:bg-neutral-800">
            <th className="px-2 py-2">Token</th>
            <th className="px-2 py-2">Supply APY</th>
            <th className="px-2 py-2">Borrow APY</th>
            <th className="px-2 py-2">Supplied</th>
            <th className="px-2 py-2">Borrowed</th>
            <th className="px-2 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {markets.map(market => (
            <tr key={market.id} className="hover:bg-neutral-100 dark:hover:bg-neutral-800">
              <td className="px-2 py-1">{market.token}</td>
              <td className="px-2 py-1">{(market.supplyApy * 100).toFixed(2)}%</td>
              <td className="px-2 py-1">{(market.borrowApy * 100).toFixed(2)}%</td>
              <td className="px-2 py-1">{market.totalSupplied}</td>
              <td className="px-2 py-1">{market.totalBorrowed}</td>
              <td className="px-2 py-1">
                <button className="bg-emerald-600 text-white px-2 py-1 rounded hover:bg-emerald-700 text-xs" onClick={() => onSelect(market)}>Lend/Borrow</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LendingForm({ market, onLend, onBorrow, error }: { market: LendingMarket; onLend: (amount: number) => void; onBorrow: (amount: number) => void; error: string }) {
  const [amount, setAmount] = useState<number>(1);
  const [submitting, setSubmitting] = useState<"none" | "lend" | "borrow">("none");

  const handleLend = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting("lend");
    try {
      await new Promise((res) => setTimeout(res, 800));
      onLend(amount);
    } finally {
      setSubmitting("none");
    }
  };
  const handleBorrow = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting("borrow");
    try {
      await new Promise((res) => setTimeout(res, 800));
      onBorrow(amount);
    } finally {
      setSubmitting("none");
    }
  };

  return (
    <div className="flex flex-col gap-2 p-4 border rounded-lg bg-white dark:bg-neutral-900 shadow mt-4">
      <div className="font-semibold">Lend/Borrow {market.token}</div>
      <form className="flex flex-col gap-2" onSubmit={handleLend}>
        <div className="flex gap-2 items-center">
          <label>Amount:</label>
          <input type="number" min={1} value={amount} onChange={e => setAmount(Number(e.target.value))} className="border rounded px-2 py-1 w-24" />
        </div>
        {error && <div className="text-red-500 text-xs">{error}</div>}
        <button type="submit" disabled={submitting !== "none"} className="bg-emerald-600 text-white px-4 py-2 rounded hover:bg-emerald-700 disabled:opacity-60">{submitting === "lend" ? "Supplying..." : "Supply"}</button>
      </form>
      <form className="flex flex-col gap-2" onSubmit={handleBorrow}>
        <button type="submit" disabled={submitting !== "none"} className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 disabled:opacity-60">{submitting === "borrow" ? "Borrowing..." : "Borrow"}</button>
      </form>
    </div>
  );
}

function LendingTable({ positions, onClose }: { positions: LendingPosition[]; onClose: (id: string) => void }) {
  return (
    <div className="overflow-x-auto rounded-lg border bg-white dark:bg-neutral-900 shadow mt-4">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-neutral-100 dark:bg-neutral-800">
            <th className="px-2 py-2">Token</th>
            <th className="px-2 py-2">Type</th>
            <th className="px-2 py-2">Amount</th>
            <th className="px-2 py-2">APY</th>
            <th className="px-2 py-2">Opened</th>
            <th className="px-2 py-2">Status</th>
            <th className="px-2 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {positions.map(pos => (
            <tr key={pos.id} className={pos.status === "Open" ? "bg-green-50 dark:bg-green-900" : "bg-neutral-100 dark:bg-neutral-800"}>
              <td className="px-2 py-1">{pos.market.token}</td>
              <td className="px-2 py-1">{pos.type}</td>
              <td className="px-2 py-1">{pos.amount}</td>
              <td className="px-2 py-1">{pos.type === "Supply" ? (pos.market.supplyApy * 100).toFixed(2) : (pos.market.borrowApy * 100).toFixed(2)}%</td>
              <td className="px-2 py-1 font-mono">{new Date(pos.openedAt).toLocaleString()}</td>
              <td className="px-2 py-1">{pos.status}</td>
              <td className="px-2 py-1">
                {pos.status === "Open" && <button className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700 text-xs" onClick={() => onClose(pos.id)}>Close</button>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function StakingLending() {
  const [pools, setPools] = useState<StakingPool[]>(mockPools);
  const [tokenFilter, setTokenFilter] = useState<Token | "">("");
  const [stakes, setStakes] = useState<Stake[]>([]);
  const [selectedPool, setSelectedPool] = useState<StakingPool | null>(null);
  const [stakeError, setStakeError] = useState<string>("");

  const [markets, setMarkets] = useState<LendingMarket[]>(mockMarkets);
  const [marketTokenFilter, setMarketTokenFilter] = useState<Token | "">("");
  const [positions, setPositions] = useState<LendingPosition[]>([]);
  const [selectedMarket, setSelectedMarket] = useState<LendingMarket | null>(null);
  const [lendingError, setLendingError] = useState<string>("");

  useEffect(() => {
    // Could fetch pools, markets, positions from backend here
  }, []);

  const handleStake = (amount: number) => {
    if (!selectedPool) return;
    if (amount < selectedPool.minStake) {
      setStakeError(`Minimum stake is ${selectedPool.minStake}`);
      return;
    }
    const now = new Date();
    const unlock = new Date(now.getTime() + selectedPool.lockupDays * 24 * 60 * 60 * 1000);
    const stake: Stake = {
      id: `STAKE${stakes.length + 1}`,
      pool: selectedPool,
      amount,
      stakedAt: now.toISOString(),
      unlockAt: unlock.toISOString(),
      status: "Active",
    };
    setStakes(prev => [stake, ...prev]);
    // Update pools: increase totalStaked for the selected pool
    setPools(prev => prev.map(p => p.id === selectedPool.id ? { ...p, totalStaked: p.totalStaked + amount } : p));
    setStakeError("");
  };

  const handleUnstake = (id: string) => {
    setStakes(prev => prev.map(s => s.id === id ? { ...s, status: "Unstaked" } : s));
  };

  const handleLend = (amount: number) => {
    if (!selectedMarket) return;
    const pos: LendingPosition = {
      id: `LEND${positions.length + 1}`,
      market: selectedMarket,
      amount,
      type: "Supply",
      openedAt: new Date().toISOString(),
      status: "Open",
    };
    setPositions(prev => [pos, ...prev]);
    // Update markets: increase totalSupplied for the selected market
    setMarkets(prev => prev.map(m => m.id === selectedMarket.id ? { ...m, totalSupplied: m.totalSupplied + amount } : m));
    setLendingError("");
  };

  const handleBorrow = (amount: number) => {
    if (!selectedMarket) return;
    const pos: LendingPosition = {
      id: `BORROW${positions.length + 1}`,
      market: selectedMarket,
      amount,
      type: "Borrow",
      openedAt: new Date().toISOString(),
      status: "Open",
    };
    setPositions(prev => [pos, ...prev]);
    // Update markets: increase totalBorrowed for the selected market
    setMarkets(prev => prev.map(m => m.id === selectedMarket.id ? { ...m, totalBorrowed: m.totalBorrowed + amount } : m));
    setLendingError("");
  };

  const handleCloseLending = (id: string) => {
    setPositions(prev => prev.map(p => p.id === id ? { ...p, status: "Closed" } : p));
  };

  // Filtering logic for pools and markets
  const filteredPools = pools.filter(p => tokenFilter ? p.token === tokenFilter : true);
  const filteredMarkets = markets.filter(m => marketTokenFilter ? m.token === marketTokenFilter : true);

  return (
    <div className="min-h-screen w-full flex flex-col gap-8 p-6 sm:p-10 bg-neutral-50 dark:bg-neutral-950">
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">Staking & Lending</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-4">
          <div className="font-semibold text-lg">Staking Pools</div>
          <div className="mb-2">
            <label className="block font-semibold">Token Filter</label>
            <select value={tokenFilter} onChange={e => setTokenFilter(e.target.value as Token | "")} className="input input-bordered">
              <option value="">All</option>
              <option value="AISEV">AISEV</option>
              <option value="BTC">BTC</option>
              <option value="ETH">ETH</option>
            </select>
          </div>
          <StakingPoolTable pools={filteredPools} onSelect={setSelectedPool} />
          {selectedPool && <StakeForm pool={selectedPool} onStake={handleStake} error={stakeError} />}
          <StakeTable stakes={stakes} onUnstake={handleUnstake} />
        </div>
        <div className="flex flex-col gap-4">
          <div className="font-semibold text-lg">Lending Markets</div>
          <div className="mb-2">
            <label className="block font-semibold">Token Filter</label>
            <select value={marketTokenFilter} onChange={e => setMarketTokenFilter(e.target.value as Token | "")} className="input input-bordered">
              <option value="">All</option>
              <option value="AISEV">AISEV</option>
              <option value="BTC">BTC</option>
              <option value="ETH">ETH</option>
            </select>
          </div>
          <LendingMarketTable markets={filteredMarkets} onSelect={setSelectedMarket} />
          {selectedMarket && <LendingForm market={selectedMarket} onLend={handleLend} onBorrow={handleBorrow} error={lendingError} />}
          <LendingTable positions={positions} onClose={handleCloseLending} />
        </div>
      </div>
      <div className="bg-white dark:bg-neutral-900 rounded-lg shadow p-4 mt-8">
        <div className="font-semibold mb-2">Staking History</div>
        <Line data={mockStakingHistory} options={{ responsive: true, plugins: { legend: { display: false } } }} height={80} />
      </div>
    </div>
  );
}