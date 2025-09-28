
import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Card from "../components/Card";
import { useAIServiceStore } from "../store/aiServicesStore";

export default function AIservices() {
  const { gpus, jobs, addJob } = useAIServiceStore();
  const [jobName, setJobName] = useState("");
  const [selectedGPU, setSelectedGPU] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobName || !selectedGPU) {
      setError("Enter job name and select GPU");
      return;
    }
    setError("");
    addJob({ name: jobName, gpu: selectedGPU });
    setJobName("");
    setSelectedGPU("");
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-950">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <Card title="AI Compute Marketplace">
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Job Name"
                value={jobName}
                onChange={e => setJobName(e.target.value)}
                className="p-2 rounded border border-gray-700 bg-gray-900 text-white"
              />
              <select
                value={selectedGPU}
                onChange={e => setSelectedGPU(e.target.value)}
                className="p-2 rounded border border-gray-700 bg-gray-900 text-white"
              >
                <option value="">Select GPU</option>
                {gpus.filter(gpu => gpu.available).map(gpu => (
                  <option key={gpu.id} value={gpu.name}>{gpu.name} (${gpu.price}/hr)</option>
                ))}
              </select>
              <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-4 py-2 rounded-xl transition-colors">Submit Job</button>
              {error && <div className="text-red-400 text-xs">{error}</div>}
            </form>
          </Card>
          <Card title="Available GPUs">
            <ul className="text-sm text-gray-200 space-y-1">
              {gpus.map(gpu => (
                <li key={gpu.id} className={`flex justify-between ${gpu.available ? "text-green-400" : "text-gray-400"}`}>
                  <span>{gpu.name}</span>
                  <span>{gpu.available ? `Available ($${gpu.price}/hr)` : "Unavailable"}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card title="My AI Jobs">
            <ul className="text-sm text-gray-200 space-y-1 max-h-64 overflow-y-auto pr-2">
              {jobs.map(job => (
                <li key={job.id} className="flex justify-between items-center">
                  <span>{job.name} on {job.gpu}</span>
                  <span className={`ml-2 px-2 py-0.5 rounded text-xs ${job.status === "completed" ? "bg-gray-700 text-gray-400" : job.status === "running" ? "bg-blue-900 text-blue-400" : "bg-yellow-900 text-yellow-400"}`}>
                    {job.status}
                  </span>
                </li>
              ))}
            </ul>
          </Card>
        </main>
      </div>
    </div>
  );
}
