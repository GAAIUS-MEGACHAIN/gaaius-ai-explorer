"use client";
import { QuantumSafeSignature } from "../types";
export default function QuantumSafeWallet({ onSign }: { onSign: (sig: QuantumSafeSignature) => void }) {
  // Simulate quantum-safe signing
  function handleSign() {
    const sig: QuantumSafeSignature = {
      publicKey: "PQ-PUBKEY-123...",
      signature: "PQ-SIGNATURE-XYZ...",
      algorithm: "Dilithium3",
      timestamp: new Date().toISOString(),
    };
    onSign(sig);
  }
  return (
    <div className="p-4 bg-white dark:bg-neutral-900 rounded-lg shadow">
      <div className="font-bold mb-2">Quantum-Safe Wallet</div>
      <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded" onClick={handleSign}>Sign Transaction (Quantum-Safe)</button>
    </div>
  );
}
