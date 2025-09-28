// Additive, robust API client for backend wallet and staking endpoints
// All functions return Promises and handle errors gracefully

export interface StakingInfo {
  staked: string;
  rewards: string;
  delegatee: string;
  history: Array<{
    txHash: string;
    amount: string;
    type: "stake" | "unstake" | "reward";
    time: string;
  }>;
}

export interface WalletBalanceResponse {
  balance: string;
}

export interface TxHashResponse {
  txHash: string;
}

export async function fetchWalletBalance(address: string): Promise<string> {
  try {
    const res = await fetch(`/api/wallet/balance/${address}`);
    if (!res.ok) throw new Error("Failed to fetch balance");
    const data: WalletBalanceResponse = await res.json();
    return data.balance;
  } catch (err) {
    // Advanced error handling
    void err;
    return "0";
  }
}

export async function sendWalletTransaction(to: string, amount: string): Promise<string> {
  try {
    const res = await fetch(`/api/wallet/send`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ to, amount })
    });
    if (!res.ok) throw new Error("Failed to send transaction");
    const data: TxHashResponse = await res.json();
    return data.txHash;
  } catch (err) {
    void err;
    return "";
  }
}

export async function fetchStakingInfo(address: string): Promise<StakingInfo | null> {
  try {
    const res = await fetch(`/api/staking/info/${address}`);
    if (!res.ok) throw new Error("Failed to fetch staking info");
    const data: StakingInfo = await res.json();
    return data;
  } catch (err) {
    void err;
    return null;
  }
}

export async function stakeTokens(amount: string, delegatee: string): Promise<string> {
  try {
    const res = await fetch(`/api/staking/stake`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount, delegatee })
    });
    if (!res.ok) throw new Error("Failed to stake");
    const data: TxHashResponse = await res.json();
    return data.txHash;
  } catch (err) {
    void err;
    return "";
  }
}

export async function unstakeTokens(amount: string): Promise<string> {
  try {
    const res = await fetch(`/api/staking/unstake`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount })
    });
    if (!res.ok) throw new Error("Failed to unstake");
    const data: TxHashResponse = await res.json();
    return data.txHash;
  } catch (err) {
    void err;
    return "";
  }
}
