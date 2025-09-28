import React, { useEffect, useState } from 'react';

interface ExplorerBlock {
  number: number;
  hash: string;
  time: string;
  txCount: number;
}

export default function BlockFeed() {
  const [blocks, setBlocks] = useState<ExplorerBlock[]>([]);
  useEffect(() => {
    const interval = setInterval(() => {
      fetch('/explorer/api/blocks').then(r => r.json()).then(d => setBlocks(d.blocks || []));
    }, 2000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="p-4 bg-white dark:bg-neutral-900 rounded-lg shadow">
      <div className="font-bold mb-2">Recent Blocks</div>
      <ul className="text-xs">
        {blocks.map((b, i) => (
          <li key={i} className="mb-1 font-mono">Block #{b.number} | {b.hash} | {b.time} | {b.txCount} txs</li>
        ))}
      </ul>
    </div>
  );
}
