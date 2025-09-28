"use client";
import { useState, useEffect } from "react";
import {
  fetchStakingProducts,
  fetchUserStakes,
  stake as stakeApi,
  unstake as unstakeApi,
  fetchStakingHistory,
  Stake,
  StakingProduct
} from "./api";

const mockUser = "user1"; // Replace with real user context

export default function StakingPage() {
  // --- State ---
  const [products, setProducts] = useState<StakingProduct[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<StakingProduct|null>(null);
  const [amount, setAmount] = useState("");
  const [stakes, setStakes] = useState<Stake[]>([]);
  const [history, setHistory] = useState<Stake[]>([]);
  const [loading, setLoading] = useState(true);
  const [stakeLoading, setStakeLoading] = useState(false);
  const [unstakeLoading, setUnstakeLoading] = useState<string|null>(null);
  const [error, setError] = useState<string|null>(null);
  const [success, setSuccess] = useState<string|null>(null);
  const [tab, setTab] = useState<"active"|"history">("active");

  // --- Effects ---
  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetchStakingProducts(),
      fetchUserStakes(mockUser),
      fetchStakingHistory(mockUser)
    ]).then(([products, stakes, history]) => {
      setProducts(products);
      setSelectedProduct(products[0]);
      setStakes(stakes);
      setHistory(history);
      setLoading(false);
    }).catch(e => {
      console.error("Error loading staking data:", e);
      setError("Failed to load staking data");
      setLoading(false);
    });
  }, []);

  // --- Handlers ---
  const handleStake = async () => {
    setStakeLoading(true);
    setError(null);
    setSuccess(null);
    if (!selectedProduct) {
      setError("Select a staking product");
      setStakeLoading(false);
      return;
    }
    const amt = parseFloat(amount);
    if (isNaN(amt) || amt < selectedProduct.minAmount || amt > selectedProduct.maxAmount) {
      setError(`Amount must be between ${selectedProduct.minAmount} and ${selectedProduct.maxAmount}`);
      setStakeLoading(false);
      return;
    }
    const res = await stakeApi(mockUser, amt, selectedProduct.duration);
    if (res.success && res.stake) {
      setStakes(s => [...s, res.stake!]);
      setSuccess("Stake successful!");
      setAmount("");
    } else {
      setError(res.error || "Stake failed");
    }
    setStakeLoading(false);
  };

  const handleUnstake = async (stakeId: string) => {
    setUnstakeLoading(stakeId);
    setError(null);
    setSuccess(null);
    const res = await unstakeApi(stakeId);
    if (res.success) {
      setStakes(s => s.map(stk => stk.id === stakeId ? { ...stk, status: "unstaked" } : stk));
      setSuccess("Unstake successful!");
    } else {
      setError(res.error || "Unstake failed");
    }
    setUnstakeLoading(null);
  };

  // --- UI ---
  return (
    <main className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-4 flex flex-col gap-4">
        <div>
          <div className="text-sm text-gray-400">Stake</div>
          <div className="text-2xl text-white font-bold">{selectedProduct ? `${selectedProduct.apy}% APY` : "-"}</div>
          <div className="mt-4 flex gap-2">
            {products.map(p => (
              <button key={p.id} className={`px-3 py-2 rounded-lg ${selectedProduct?.id===p.id? 'bg-blue-600' : 'bg-[#0f1720]'}`} onClick={() => setSelectedProduct(p)}>{p.duration}m</button>
            ))}
          </div>
          <div className="mt-4">
            <input className="bg-[#0a0f13] px-3 py-2 rounded-lg text-sm text-white" placeholder="Amount to stake" value={amount} onChange={(e)=>setAmount(e.target.value)} />
            <button className="mt-3 px-4 py-2 rounded-xl bg-[#0b8f6b] text-white" onClick={handleStake} disabled={stakeLoading}>{stakeLoading ? "Staking..." : "Confirm Stake"}</button>
          </div>
          {error && <div className="text-xs text-red-500 mt-2">{error}</div>}
          {success && <div className="text-xs text-green-500 mt-2">{success}</div>}
        </div>
        <div className="mt-4">
          <div className="font-semibold text-white mb-2">Product Details</div>
          {selectedProduct && <div className="text-xs text-gray-300">
            <div>Duration: {selectedProduct.duration} months</div>
            <div>APY: {selectedProduct.apy}%</div>
            <div>Min: {selectedProduct.minAmount} GAAIUS MEGACHAIN</div>
            <div>Max: {selectedProduct.maxAmount} GAAIUS MEGACHAIN</div>
            <div>{selectedProduct.description}</div>
          </div>}
        </div>
      </div>
      <div className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-4 flex flex-col gap-4">
        <div className="flex gap-4 mb-2">
          <button className={`px-3 py-1 rounded ${tab==='active'?'bg-blue-600 text-white':'bg-[#1a2230] text-gray-300'}`} onClick={()=>setTab('active')}>Active Stakes</button>
          <button className={`px-3 py-1 rounded ${tab==='history'?'bg-blue-600 text-white':'bg-[#1a2230] text-gray-300'}`} onClick={()=>setTab('history')}>History</button>
        </div>
        {loading ? <div className="text-gray-300">Loading...</div> : tab==='active' ? (
          <div>
            {stakes.length === 0 ? <div className="text-gray-300">No active stakes yet.</div> : (
              <table className="w-full text-xs">
                <thead><tr><th>Amount</th><th>Duration</th><th>APY</th><th>Start</th><th>End</th><th>Status</th><th>Rewards</th><th>Action</th></tr></thead>
                <tbody>
                  {stakes.filter(s=>s.status!=='unstaked').map(stk => (
                    <tr key={stk.id}>
                      <td>{stk.amount}</td>
                      <td>{stk.duration}m</td>
                      <td>{stk.apy}%</td>
                      <td>{stk.start}</td>
                      <td>{stk.end}</td>
                      <td>{stk.status}</td>
                      <td>{stk.rewards}</td>
                      <td>{stk.status==='active' && <button className="px-2 py-1 rounded bg-red-600 text-white text-xs" onClick={()=>handleUnstake(stk.id)} disabled={unstakeLoading===stk.id}>{unstakeLoading===stk.id ? "Unstaking..." : "Unstake"}</button>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        ) : (
          <div>
            {history.length === 0 ? <div className="text-gray-300">No staking history.</div> : (
              <table className="w-full text-xs">
                <thead><tr><th>Amount</th><th>Duration</th><th>APY</th><th>Start</th><th>End</th><th>Status</th><th>Rewards</th></tr></thead>
                <tbody>
                  {history.map(stk => (
                    <tr key={stk.id}>
                      <td>{stk.amount}</td>
                      <td>{stk.duration}m</td>
                      <td>{stk.apy}%</td>
                      <td>{stk.start}</td>
                      <td>{stk.end}</td>
                      <td>{stk.status}</td>
                      <td>{stk.rewards}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
