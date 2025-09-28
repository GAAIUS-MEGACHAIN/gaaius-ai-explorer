import React, { useEffect, useState } from 'react';

interface ExplorerJob {
  id: string | number;
  status: string;
  owner: string;
  time: string;
}

export default function JobFeed() {
  const [jobs, setJobs] = useState<ExplorerJob[]>([]);
  useEffect(() => {
    const interval = setInterval(() => {
      fetch('/explorer/api/jobs').then(r => r.json()).then(d => setJobs(d.jobs || []));
    }, 2000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="p-4 bg-white dark:bg-neutral-900 rounded-lg shadow">
      <div className="font-bold mb-2">Recent Jobs</div>
      <ul className="text-xs">
        {jobs.map((j, i) => (
          <li key={i} className="mb-1 font-mono">Job #{j.id} | {j.status} | {j.owner} | {j.time}</li>
        ))}
      </ul>
    </div>
  );
}
