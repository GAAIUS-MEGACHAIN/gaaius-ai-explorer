"use client";
import { useState } from "react";

export default function AIservicesPage() {
  const [jobs, setJobs] = useState<{id:string, name:string, status:string}[]>([]);
  const [name, setName] = useState("");
  const createJob = () => {
    if(!name) return alert('Name required');
    setJobs((p) => [{ id: Date.now().toString(36), name, status: 'queued' }, ...p]);
    setName("");
  };
  return (
    <main className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <div className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-4">
          <div className="text-sm text-gray-400">Submit AI Job</div>
          <div className="mt-3 flex gap-2">
            <input className="bg-[#0a0f13] px-3 py-2 rounded-lg text-sm text-white flex-1" placeholder="Job name or model" value={name} onChange={(e)=>setName(e.target.value)} />
            <button className="px-4 py-2 rounded-xl bg-blue-600" onClick={createJob}>Submit</button>
          </div>
        </div>
        <div className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-4 mt-6">
          <div className="text-sm text-gray-400">Jobs</div>
          <ul className="mt-3 space-y-2">
            {jobs.map(j => (
              <li key={j.id} className="flex justify-between items-center text-white p-2 rounded-lg bg-transparent hover:bg-[#07121a]">
                <div>
                  <div className="text-sm">{j.name}</div>
                  <div className="text-xs text-gray-500">{j.status}</div>
                </div>
                <div className="text-xs text-gray-400">{j.id.slice(0,6)}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="hidden md:block">
        <div className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-4">
          <div className="text-sm text-gray-400">Rent GPU</div>
          <div className="mt-3">Offer/Request marketplace for GPUs and compute credits.</div>
          <button className="mt-4 w-full px-4 py-2 rounded-xl bg-[#0f1720]">Browse Offers</button>
        </div>
      </div>
    </main>
  );
}
