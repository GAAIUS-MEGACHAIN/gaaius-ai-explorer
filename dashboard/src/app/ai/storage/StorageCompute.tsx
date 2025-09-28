"use client";
import { useState, useEffect, useRef } from "react";

interface FileMeta {
  name: string;
  size: number;
  uploaded: string;
}
interface Job {
  id: string;
  filename: string;
  command: string;
  status: string;
  submitted: string;
  logs: string[];
}

export default function StorageCompute() {
  // --- State ---
  const [files, setFiles] = useState<FileMeta[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadStatus, setUploadStatus] = useState("");
  const [jobs, setJobs] = useState<Job[]>([]);
  const [jobCommand, setJobCommand] = useState("");
  const [jobFile, setJobFile] = useState("");
  const [jobStatus, setJobStatus] = useState("");
  const [activeJob, setActiveJob] = useState<Job | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  // --- File Management ---
  async function fetchFiles() {
    const res = await fetch("/api/storage/files");
    const data = await res.json();
    setFiles(data.files.map((name: string) => ({ name, size: 0, uploaded: "-" })));
  }
  useEffect(() => { fetchFiles(); }, []);

  async function handleUpload() {
    if (!selectedFile) return;
    setUploadStatus("Uploading...");
    const form = new FormData();
    form.append("file", selectedFile);
    const res = await fetch("/api/storage/upload", { method: "POST", body: form });
    if (res.ok) {
      setUploadStatus("Upload complete");
      fetchFiles();
      setSelectedFile(null);
      if (fileInput.current) fileInput.current.value = "";
    } else {
      setUploadStatus("Upload failed");
    }
  }
  async function handleDownload(name: string) {
    const res = await fetch(`/api/storage/download/${name}`);
    if (!res.ok) return;
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    window.URL.revokeObjectURL(url);
  }
  async function handleDelete(name: string) {
    await fetch(`/api/storage/delete/${name}`, { method: "DELETE" });
    fetchFiles();
  }

  // --- Compute Jobs ---
  async function fetchJobs() {
    const res = await fetch("/api/storage/jobs");
    const data = await res.json();
    setJobs(data.jobs);
  }
  useEffect(() => { fetchJobs(); const t = setInterval(fetchJobs, 2000); return () => clearInterval(t); }, []);

  async function handleSubmitJob() {
    setJobStatus("Submitting...");
    const res = await fetch("/api/storage/job", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ filename: jobFile, command: jobCommand })
    });
    if (res.ok) {
      setJobStatus("Job submitted");
      setJobCommand("");
      setJobFile("");
      fetchJobs();
    } else {
      setJobStatus("Failed to submit job");
    }
  }
  function openJobDetails(job: Job) { setActiveJob(job); }
  function closeJobDetails() { setActiveJob(null); }

  // --- Main Render ---
  return (
    <div className="flex flex-col gap-8" aria-label="Storage/Compute Dashboard">
      <h2 className="text-2xl font-bold mb-2">Storage & Compute</h2>
      {/* File Management */}
      <div className="bg-white dark:bg-neutral-900 rounded-lg p-6 shadow">
        <h3 className="text-lg font-semibold mb-2">File Storage</h3>
        <div className="flex gap-2 mb-4">
          <input type="file" ref={fileInput} onChange={e => setSelectedFile(e.target.files?.[0] || null)} />
          <button onClick={handleUpload} className="bg-blue-600 text-white px-4 py-2 rounded-lg">Upload</button>
          {uploadStatus && <span className="ml-2 text-sm">{uploadStatus}</span>}
        </div>
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-neutral-200 dark:bg-neutral-800">
              <th className="px-2 py-1">File</th>
              <th className="px-2 py-1">Actions</th>
            </tr>
          </thead>
          <tbody>
            {files.map((f, i) => (
              <tr key={i} className="border-b border-neutral-200 dark:border-neutral-800">
                <td className="px-2 py-1">{f.name}</td>
                <td className="px-2 py-1 flex gap-2">
                  <button onClick={() => handleDownload(f.name)} className="underline text-blue-600">Download</button>
                  <button onClick={() => handleDelete(f.name)} className="underline text-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Compute Jobs */}
      <div className="bg-white dark:bg-neutral-900 rounded-lg p-6 shadow">
        <h3 className="text-lg font-semibold mb-2">Distributed Compute</h3>
        <div className="flex gap-2 mb-4">
          <select value={jobFile} onChange={e => setJobFile(e.target.value)} className="rounded border p-2">
            <option value="">Select file</option>
            {files.map(f => <option key={f.name} value={f.name}>{f.name}</option>)}
          </select>
          <input type="text" placeholder="Command (e.g. python script.py)" value={jobCommand} onChange={e => setJobCommand(e.target.value)} className="rounded border p-2 w-96" />
          <button onClick={handleSubmitJob} className="bg-green-600 text-white px-4 py-2 rounded-lg">Submit Job</button>
          {jobStatus && <span className="ml-2 text-sm">{jobStatus}</span>}
        </div>
        <table className="min-w-full text-sm">
          <thead>
            <tr className="bg-neutral-200 dark:bg-neutral-800">
              <th className="px-2 py-1">Job ID</th>
              <th className="px-2 py-1">File</th>
              <th className="px-2 py-1">Command</th>
              <th className="px-2 py-1">Status</th>
              <th className="px-2 py-1">Submitted</th>
              <th className="px-2 py-1">Details</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((j, i) => (
              <tr key={i} className="border-b border-neutral-200 dark:border-neutral-800">
                <td className="px-2 py-1">{j.id}</td>
                <td className="px-2 py-1">{j.filename}</td>
                <td className="px-2 py-1">{j.command}</td>
                <td className="px-2 py-1">{j.status}</td>
                <td className="px-2 py-1">{j.submitted}</td>
                <td className="px-2 py-1"><button onClick={() => openJobDetails(j)} className="underline text-blue-600">View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Job Details Modal */}
      {activeJob && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-neutral-900 rounded-lg p-8 max-w-lg w-full relative">
            <button onClick={closeJobDetails} className="absolute top-2 right-2 text-2xl">×</button>
            <h2 className="text-2xl font-bold mb-2">Job {activeJob.id}</h2>
            <div className="mb-2">File: {activeJob.filename}</div>
            <div className="mb-2">Command: {activeJob.command}</div>
            <div className="mb-2">Status: {activeJob.status}</div>
            <div className="mb-2">Submitted: {activeJob.submitted}</div>
            <div className="mb-2">Logs:</div>
            <ul className="list-disc ml-6 max-h-32 overflow-y-auto">
              {activeJob.logs.map((l, i) => <li key={i}>{l}</li>)}
            </ul>
          </div>
        </div>
      )}
      {/* Help Section */}
      <div className="mt-8 p-4 bg-neutral-100 dark:bg-neutral-800 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">Help & Documentation</h3>
        <ul className="list-disc ml-6">
          <li>Upload, download, and manage files in secure distributed storage.</li>
          <li>Submit compute jobs on uploaded files and monitor their status and logs.</li>
          <li>All actions are logged and auditable for enterprise compliance.</li>
          <li>Contact support for advanced configuration, quotas, or troubleshooting.</li>
        </ul>
      </div>
    </div>
  );
}