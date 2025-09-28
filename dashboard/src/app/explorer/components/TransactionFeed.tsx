import React, { useEffect, useState } from 'react';

interface ExplorerTransaction {
  hash: string;
  type: string;
  amount: string;
  counterparty: string;
  time: string;
}

export default function TransactionFeed() {
  const [txs, setTxs] = useState<ExplorerTransaction[]>([]);
  useEffect(() => {
    const interval = setInterval(() => {
      fetch('/explorer/api/transactions').then(r => r.json()).then(d => setTxs(d.transactions || []));
    }, 2000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="p-4 bg-white dark:bg-neutral-900 rounded-lg shadow">
      <div className="font-bold mb-2">Recent Transactions</div>
      <ul className="text-xs">
        {txs.map((tx, i) => (
          <li key={i} className="mb-1 font-mono">{tx.hash} | {tx.type} | {tx.amount} | {tx.counterparty} | {tx.time}</li>
        ))}
      </ul>
    </div>
  );
}
