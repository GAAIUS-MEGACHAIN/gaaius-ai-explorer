import React from 'react';
import type { QuantumSafeWallet } from "../quantumSafeWallet";

// Define WalletTransaction type here or import from a shared types file
export interface WalletTransaction {
  to: string;
  from: string;
  amount: string;
  data?: string;
  nonce?: number;
  signature?: string;
  publicKey?: string;
}

interface QuantumSafeSignaturePanelProps {
  tx: WalletTransaction;
  onSign: (signedTx: WalletTransaction) => void;
  wallet: QuantumSafeWallet;
}

const QuantumSafeSignaturePanel: React.FC<QuantumSafeSignaturePanelProps> = ({ tx, onSign, wallet }) => {
  const [status, setStatus] = React.useState('');

  async function handleSign() {
    setStatus('Signing...');
    try {
      // Dynamically import to avoid SSR issues
      const { signTransactionQS } = await import('../quantumSafeWallet');
      const signed = await signTransactionQS(wallet, tx);
      setStatus('Signed!');
      onSign(signed);
    } catch (e) {
      setStatus('Error: ' + ((e as { message?: string }).message || e?.toString?.() || 'Unknown error'));
    }
  }

  return (
    <div className="p-4 border rounded-lg bg-gray-50">
      <h3 className="font-bold mb-2">Quantum-Safe Signature</h3>
      <button onClick={handleSign} className="btn btn-primary">Sign Transaction</button>
      {status && <div className="mt-2 text-xs text-gray-600">{status}</div>}
    </div>
  );
};

export default QuantumSafeSignaturePanel;
