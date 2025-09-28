
"use client";
import { useState, useEffect, useRef } from "react";
import { saveAs } from "file-saver";
import {
  fetchWalletInfo,
  fetchWalletHistory,
  sendTransaction,
  downloadBackup,
  WalletInfo,
  TxHistoryEntry
} from "./api";

const mockAddress = "0x1234567890abcdef"; // Replace with real wallet context

function ActivityFeed({ address }: { address: string }) {
  const [activity, setActivity] = useState<TxHistoryEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!address) return;
    setLoading(true);
    async function fetchActivity() {
      try {
        const data = await fetchWalletHistory(address);
        setActivity(data || []);
      } catch (e) {
        if (typeof window !== "undefined") console.error("ActivityFeed fetch error:", e);
        setActivity([]);
      } finally {
        setLoading(false);
      }
    }
    fetchActivity();
    intervalRef.current = setInterval(fetchActivity, 10000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [address]);

  return (
    <div className="p-4 border rounded-lg bg-gray-50 mb-4">
      <h3 className="font-bold mb-2">Activity Feed</h3>
      {loading ? <div>Loading...</div> : (
        <ul className="text-xs max-h-40 overflow-y-auto">
          {activity.length === 0 && <li>No recent activity.</li>}
          {activity.map((entry, i) => (
            <li key={i} className="mb-1">
              <span className={entry.type === 'send' ? 'text-red-600' : 'text-green-600'}>
                {entry.type === 'send' ? 'Sent' : 'Received'}
              </span>{' '}
              {entry.amount} to/from {entry.counterparty} <span className="text-gray-400">({entry.time})</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function WalletPage() {
  // --- State ---
  const [wallet, setWallet] = useState<WalletInfo|null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string|null>(null);
  const [sendTo, setSendTo] = useState("");
  const [sendAmount, setSendAmount] = useState("");
  const [sendMemo, setSendMemo] = useState("");
  const [sendLoading, setSendLoading] = useState(false);
  const [sendSuccess, setSendSuccess] = useState<string|null>(null);
  const [sendError, setSendError] = useState<string|null>(null);
  const [backupLoading, setBackupLoading] = useState(false);
  const [backupSuccess, setBackupSuccess] = useState<string|null>(null);
  const [backupError, setBackupError] = useState<string|null>(null);

  // --- Effects ---
  useEffect(() => {
    setLoading(true);
    fetchWalletInfo(mockAddress)
      .then(setWallet)
      .catch(e => {
        setWallet(null);
        setError("Failed to load wallet info");
        if (typeof window !== "undefined") console.error("WalletPage fetchWalletInfo error:", e);
      })
      .finally(() => setLoading(false));
  }, []);

  // --- Handlers ---
  const handleSend = async () => {
    setSendLoading(true);
    setSendError(null);
    setSendSuccess(null);
    if (!wallet) {
      setSendError("Wallet not loaded");
      setSendLoading(false);
      return;
    }
    if (!sendTo || !sendAmount) {
      setSendError("Recipient and amount required");
      setSendLoading(false);
      return;
    }
    const res = await sendTransaction(wallet.address, sendTo, sendAmount, sendMemo);
    if (res.success) {
      setSendSuccess(`Transaction sent! Hash: ${res.hash}`);
      setSendTo("");
      setSendAmount("");
      setSendMemo("");
    } else {
      setSendError(res.error || "Send failed");
    }
    setSendLoading(false);
  };

  const handleDownloadBackup = async () => {
    setBackupLoading(true);
    setBackupError(null);
    setBackupSuccess(null);
    if (!wallet) {
      setBackupError("Wallet not loaded");
      setBackupLoading(false);
      return;
    }
    const passphrase = prompt("Enter a strong passphrase to encrypt your backup:");
    if (!passphrase || passphrase.length < 8) {
      setBackupError("Passphrase must be at least 8 characters.");
      setBackupLoading(false);
      return;
    }
    const blob = await downloadBackup(wallet.address, passphrase);
    if (blob) {
      saveAs(blob, `AISEV_wallet_backup_${wallet.address}.enc`);
      setBackupSuccess("Backup downloaded. Store it securely and remember your passphrase!");
    } else {
      setBackupError("Backup failed");
    }
    setBackupLoading(false);
  };

  // --- UI ---
  return (
    <div className="min-h-screen w-full flex flex-col gap-8 p-6 sm:p-10 bg-neutral-50 dark:bg-neutral-950">
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">Wallet</h1>
      {loading ? <div>Loading wallet...</div> : error ? <div className="text-red-600">{error}</div> : wallet && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-md p-6 border border-neutral-200 dark:border-neutral-800 flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <div className="text-xs text-gray-400">Address</div>
              <div className="font-mono text-sm text-blue-600 break-all">{wallet.address}</div>
              <div className="text-xs text-gray-400 mt-2">AISEV Balance</div>
              <div className="text-2xl font-bold text-neutral-900 dark:text-white">{wallet.balance} <span className="text-xs">AISEV</span></div>
              {wallet.btcAddress && <>
                <div className="text-xs text-gray-400 mt-2">Bitcoin Address</div>
                <div className="font-mono text-sm text-yellow-600 break-all">{wallet.btcAddress}</div>
                <div className="text-xs text-gray-400 mt-2">BTC Balance</div>
                <div className="text-lg font-bold text-yellow-600">{wallet.btcBalance} <span className="text-xs">BTC</span></div>
              </>}
            </div>
            <button className="mt-2 px-4 py-2 rounded bg-blue-600 text-white" onClick={handleDownloadBackup} disabled={backupLoading}>{backupLoading ? "Downloading..." : "Download Backup"}</button>
            {backupError && <div className="text-xs text-red-500 mt-1">{backupError}</div>}
            {backupSuccess && <div className="text-xs text-green-500 mt-1">{backupSuccess}</div>}
          </div>
          <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-md p-6 border border-neutral-200 dark:border-neutral-800 flex flex-col gap-4">
            <div className="font-semibold mb-2">Send AISEV</div>
            <input className="border rounded px-2 py-1 mb-2" placeholder="Recipient address" value={sendTo} onChange={e=>setSendTo(e.target.value)} />
            <input className="border rounded px-2 py-1 mb-2" placeholder="Amount" value={sendAmount} onChange={e=>setSendAmount(e.target.value)} />
            <input className="border rounded px-2 py-1 mb-2" placeholder="Memo (optional)" value={sendMemo} onChange={e=>setSendMemo(e.target.value)} />
            <button className="px-4 py-2 rounded bg-green-600 text-white" onClick={handleSend} disabled={sendLoading}>{sendLoading ? "Sending..." : "Send"}</button>
            {sendError && <div className="text-xs text-red-500 mt-1">{sendError}</div>}
            {sendSuccess && <div className="text-xs text-green-500 mt-1">{sendSuccess}</div>}
          </div>
        </div>
      )}
      <div className="max-w-2xl mt-8">
        <ActivityFeed address={mockAddress} />
      </div>
    </div>
  );
}
