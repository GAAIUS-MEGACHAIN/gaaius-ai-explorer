import axios from "axios";

export interface Stake {
  id: string;
  user: string;
  amount: number;
  duration: number;
  start: string;
  end: string;
  apy: number;
  status: "active" | "unstaked" | "pending";
  rewards: number;
}

export interface StakingProduct {
  id: string;
  duration: number;
  apy: number;
  minAmount: number;
  maxAmount: number;
  description: string;
}

export async function fetchStakingProducts(): Promise<StakingProduct[]> {
  try {
    const res = await axios.get("/api/staking/products");
    return res.data;
  } catch (e) {
    if (typeof window !== "undefined") console.error("fetchStakingProducts error:", e);
    return [
      { id: "3m", duration: 3, apy: 19.57, minAmount: 10, maxAmount: 10000, description: "3 months fixed staking" },
      { id: "6m", duration: 6, apy: 22.5, minAmount: 10, maxAmount: 10000, description: "6 months fixed staking" },
      { id: "12m", duration: 12, apy: 25.0, minAmount: 10, maxAmount: 10000, description: "12 months fixed staking" }
    ];
  }
}

export async function fetchUserStakes(user: string): Promise<Stake[]> {
  try {
    const res = await axios.get(`/api/staking/user/${user}`);
    return res.data;
  } catch (e) {
    if (typeof window !== "undefined") console.error("fetchUserStakes error:", e);
    return [];
  }
}

export async function stake(user: string, amount: number, duration: number): Promise<{ success: boolean; stake?: Stake; error?: string }> {
  try {
    const res = await axios.post("/api/staking/stake", { user, amount, duration });
    return { success: true, stake: res.data };
  } catch (e) {
    if (typeof window !== "undefined") console.error("stake error:", e);
    return { success: false, error: (e as Error).message };
  }
}

export async function unstake(stakeId: string): Promise<{ success: boolean; error?: string }> {
  try {
    await axios.post(`/api/staking/unstake`, { stakeId });
    return { success: true };
  } catch (e) {
    if (typeof window !== "undefined") console.error("unstake error:", e);
    return { success: false, error: (e as Error).message };
  }
}

export async function fetchStakingHistory(user: string): Promise<Stake[]> {
  try {
    const res = await axios.get(`/api/staking/history/${user}`);
    return res.data;
  } catch (e) {
    if (typeof window !== "undefined") console.error("fetchStakingHistory error:", e);
    return [];
  }
}

// Add more advanced staking APIs as needed
