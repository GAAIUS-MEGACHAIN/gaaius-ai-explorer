import axios from "axios";

export interface WalletInfo {
  address: string;
  publicKey: string;
  btcAddress?: string;
  balance: string;
  btcBalance?: string;
  mnemonic?: string;
}

export interface TxHistoryEntry {
  hash: string;
  type: "send" | "receive";
  amount: string;
  counterparty: string;
  time: string;
  status: "pending" | "confirmed" | "failed";
}

export async function fetchWalletInfo(address: string): Promise<WalletInfo> {
  try {
    const res = await axios.get(`/api/wallet/info?address=${address}`);
    return res.data;
  } catch (e) {
    if (typeof window !== "undefined") console.error("fetchWalletInfo error:", e);
    return {
      address,
      publicKey: "0x...",
      btcAddress: "bc1...",
      balance: "1000.00",
      btcBalance: "0.01",
      mnemonic: undefined
    };
  }
}

export async function fetchWalletHistory(address: string): Promise<TxHistoryEntry[]> {
  try {
    const res = await axios.get(`/api/wallet/history?address=${address}`);
    return res.data.history;
  } catch (e) {
    if (typeof window !== "undefined") console.error("fetchWalletHistory error:", e);
    return [];
  }
}

export async function sendTransaction(from: string, to: string, amount: string, memo?: string): Promise<{ success: boolean; hash?: string; error?: string }> {
  try {
    const res = await axios.post(`/api/wallet/send`, { from, to, amount, memo });
    return { success: true, hash: res.data.hash };
  } catch (e) {
    if (typeof window !== "undefined") console.error("sendTransaction error:", e);
    return { success: false, error: (e as Error).message };
  }
}

export async function downloadBackup(address: string, passphrase: string): Promise<Blob|null> {
  try {
    const res = await axios.post(`/api/wallet/backup`, { address, passphrase }, { responseType: "blob" });
    return res.data;
  } catch (e) {
    if (typeof window !== "undefined") console.error("downloadBackup error:", e);
    return null;
  }
}

// Add more advanced wallet APIs as needed
