import React, { useEffect, useState } from 'react';

export default function TpsDashboard() {
  const [tps, setTps] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      fetch('/monitoring/api/tps').then(r => r.json()).then(d => setTps(d.tps));
    }, 2000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="p-4 bg-white dark:bg-neutral-900 rounded-lg shadow">
      <div className="font-bold mb-2">Transactions Per Second (TPS)</div>
      <div className="text-3xl font-mono text-blue-600">{tps}</div>
    </div>
  );
}
