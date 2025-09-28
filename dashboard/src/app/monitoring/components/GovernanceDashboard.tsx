import React, { useEffect, useState } from 'react';

export default function GovernanceDashboard() {
  const [proposals, setProposals] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      fetch('/monitoring/api/governance').then(r => r.json()).then(d => setProposals(d.proposals));
    }, 2000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="p-4 bg-white dark:bg-neutral-900 rounded-lg shadow">
      <div className="font-bold mb-2">Active Governance Proposals</div>
      <div className="text-3xl font-mono text-orange-600">{proposals}</div>
    </div>
  );
}
