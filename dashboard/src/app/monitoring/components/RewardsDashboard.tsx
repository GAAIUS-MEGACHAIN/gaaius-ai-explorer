import React, { useEffect, useState } from 'react';

export default function RewardsDashboard() {
  const [rewards, setRewards] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      fetch('/monitoring/api/rewards').then(r => r.json()).then(d => setRewards(d.rewards));
    }, 2000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="p-4 bg-white dark:bg-neutral-900 rounded-lg shadow">
      <div className="font-bold mb-2">Total Rewards Distributed</div>
      <div className="text-3xl font-mono text-green-600">{rewards}</div>
    </div>
  );
}
