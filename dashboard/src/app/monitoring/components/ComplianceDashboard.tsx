import React, { useEffect, useState } from 'react';

export default function ComplianceDashboard() {
  const [compliance, setCompliance] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      fetch('/monitoring/api/compliance').then(r => r.json()).then(d => setCompliance(d.compliance));
    }, 2000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="p-4 bg-white dark:bg-neutral-900 rounded-lg shadow">
      <div className="font-bold mb-2">Compliance Events</div>
      <div className="text-3xl font-mono text-red-600">{compliance}</div>
    </div>
  );
}
