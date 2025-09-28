
"use client";

import { useState } from "react";
import { generateQuantumSafeWalletAsync, importQuantumSafeWallet, QuantumSafeWallet } from "./quantumSafeWallet";


export default function WalletPage() {
  const [mode, setMode] = useState<"none"|"create"|"connect">("none");
  const [mnemonic, setMnemonic] = useState<string>("");
  const [importMnemonic, setImportMnemonic] = useState<string>("");
  const [wallet, setWallet] = useState<QuantumSafeWallet|null>(null);
  const [error, setError] = useState<string|null>(null);

  // Create Account flow
  const handleCreate = async () => {
    setError(null);
    try {
      const w = await generateQuantumSafeWalletAsync();
      setMnemonic(w.mnemonic);
      setWallet(w);
      setMode("create");
    } catch (e) {
      setError((e as Error).message);
    }
  };

  // Connect (import) flow
  const handleConnect = async () => {
    setError(null);
    try {
      const w = await importQuantumSafeWallet(importMnemonic.trim());
      setWallet(w);
      setMode("connect");
    } catch (e) {
      setError((e as Error).message);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col gap-8 p-6 sm:p-10 bg-neutral-50 dark:bg-neutral-950">
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">Wallet</h1>
      {mode === "none" && (
        <div className="flex flex-col gap-4 max-w-md mx-auto">
          <button className="px-6 py-3 rounded-xl bg-blue-600 text-white font-bold text-lg" onClick={handleCreate}>Create Account</button>
          <div className="text-center text-gray-500">or</div>
          <div className="flex flex-col gap-2">
            <input className="border rounded px-3 py-2" placeholder="Enter your 12-word seed phrase" value={importMnemonic} onChange={e=>setImportMnemonic(e.target.value)} />
            <button className="px-6 py-3 rounded-xl bg-green-600 text-white font-bold text-lg" onClick={handleConnect}>Connect</button>
          </div>
        </div>
      )}
      {mode === "create" && wallet && (
        <div className="max-w-lg mx-auto bg-white dark:bg-neutral-900 rounded-xl shadow-md p-6 border border-neutral-200 dark:border-neutral-800 flex flex-col gap-4 items-center">
          <div className="text-lg font-semibold text-center">Your 12-word Seed Phrase</div>
          <div className="font-mono text-base text-blue-600 bg-blue-50 dark:bg-blue-950 rounded p-4 text-center break-words select-all">{mnemonic}</div>
          <div className="text-xs text-gray-500 text-center">Write this down and store it securely. This is the ONLY way to recover your account.</div>
          <button className="mt-4 px-6 py-2 rounded bg-gray-800 text-white" onClick={()=>setMode("none")}>Done</button>
        </div>
      )}
      {mode === "connect" && wallet && (
        <div className="max-w-lg mx-auto bg-white dark:bg-neutral-900 rounded-xl shadow-md p-6 border border-neutral-200 dark:border-neutral-800 flex flex-col gap-4 items-center">
          <div className="text-lg font-semibold text-center">Wallet Connected</div>
          <div className="font-mono text-base text-blue-600 bg-blue-50 dark:bg-blue-950 rounded p-4 text-center break-words select-all">{wallet.address}</div>
          <button className="mt-4 px-6 py-2 rounded bg-gray-800 text-white" onClick={()=>setMode("none")}>Disconnect</button>
        </div>
      )}
      {error && <div className="text-red-600 text-center mt-4">{error}</div>}
    </div>
  );
}


