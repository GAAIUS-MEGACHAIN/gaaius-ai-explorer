import React, { useEffect, useState } from 'react';

export default function JobStatsDashboard() {
  const [jobs, setJobs] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      fetch('/monitoring/api/job-stats').then(r => r.json()).then(d => setJobs(d.jobs));
    }, 2000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="p-4 bg-white dark:bg-neutral-900 rounded-lg shadow">
      <div className="font-bold mb-2">Active Jobs</div>
      <div className="text-3xl font-mono text-purple-600">{jobs}</div>
    </div>
  );
}
