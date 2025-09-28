"use client";
import { useState, useEffect } from "react";

// --- Types ---
interface Model {
  id: string;
  name: string;
  version: string;
  uploaded: string;
  status: string;
  endpoint?: string;
  resources: string;
  logs: string[];
  owner: string;
  description?: string;
  tags?: string[];
  fileName?: string; // Optional, only for uploaded models
}

interface User {
  id: string;
  name: string;
  email: string;
  balance: string;
  preferences: Record<string, boolean>;
}

// --- Subcomponents ---
function UserAccount({ user }: { user: User }) {
  return (
    <div className="mb-6 flex flex-col gap-2">
      <div className="font-bold text-lg">Welcome, {user.name}</div>
      <div>Email: {user.email}</div>
      <div>Balance: <span className="font-mono">{user.balance}</span></div>
    </div>
  );
}

interface SettingsPanelProps {
  preferences: Record<string, boolean>;
  setPreferences: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
}

function SettingsPanel({ preferences, setPreferences }: SettingsPanelProps) {
  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold mb-2">Settings</h3>
      <label className="flex items-center gap-2 mb-2">
        <input type="checkbox" checked={preferences.darkMode} onChange={e => setPreferences((p) => ({ ...p, darkMode: e.target.checked }))} />
        Dark Mode
      </label>
      <label className="flex items-center gap-2 mb-2">
        <input type="checkbox" checked={preferences.notifications} onChange={e => setPreferences((p) => ({ ...p, notifications: e.target.checked }))} />
        Enable Notifications
      </label>
    </div>
  );
}

function HelpSection() {
  return (
    <div className="mt-8 p-4 bg-neutral-100 dark:bg-neutral-800 rounded-lg">
      <h3 className="text-lg font-semibold mb-2">Help & Documentation</h3>
      <ul className="list-disc ml-6">
        <li>Upload your AI/ML model (ONNX, PyTorch, TensorFlow, etc.) using the form below.</li>
        <li>Manage model versions, deployments, and endpoints in the dashboard.</li>
        <li>Monitor logs, resource usage, and deployment status in real time.</li>
        <li>Rollback to previous versions or redeploy as needed.</li>
        <li>Contact support for advanced configuration or troubleshooting.</li>
      </ul>
    </div>
  );
}

function ModelUpload({ onUpload }: { onUpload: (model: Model) => void }) {
  const [name, setName] = useState("");
  const [version, setVersion] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [desc, setDesc] = useState("");
  const [tags, setTags] = useState("");
  const [status, setStatus] = useState("");

  async function handleUpload() {
    setStatus("Uploading...");
    // Real usage: validate file before upload
    if (!file) {
      setStatus("Please select a model file to upload.");
      return;
    }
    // Simulate upload
    setTimeout(() => {
      setStatus("Upload complete!");
      onUpload({
        id: Math.random().toString(36).slice(2),
        name,
        version,
        uploaded: new Date().toISOString(),
        status: "pending",
        resources: "2xA100, 32GB RAM",
        logs: ["Model uploaded."],
        owner: "alice@aisev.com",
        description: desc,
        tags: tags.split(",").map(t => t.trim()),
        fileName: file.name,
      });
      setName(""); setVersion(""); setFile(null); setDesc(""); setTags("");
    }, 1200);
  }

  return (
    <div className="mb-8 p-4 bg-neutral-50 dark:bg-neutral-900 rounded-lg">
      <h3 className="text-lg font-semibold mb-2">Upload New Model</h3>
      <div className="flex flex-wrap gap-4 items-center mb-2">
        <input type="text" placeholder="Model Name" value={name} onChange={e => setName(e.target.value)} className="rounded border p-2 w-48" />
        <input type="text" placeholder="Version" value={version} onChange={e => setVersion(e.target.value)} className="rounded border p-2 w-32" />
        <input type="file" accept=".onnx,.pt,.pth,.pb,.h5,.zip" onChange={e => setFile(e.target.files?.[0] || null)} className="rounded border p-2" />
      </div>
      <div className="flex flex-wrap gap-4 items-center mb-2">
        <input type="text" placeholder="Tags (comma separated)" value={tags} onChange={e => setTags(e.target.value)} className="rounded border p-2 w-64" />
        <input type="text" placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} className="rounded border p-2 w-96" />
      </div>
      <button onClick={handleUpload} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg">Upload Model</button>
      {status && <span className="ml-4 text-sm">{status}</span>}
    </div>
  );
}

interface ModelTableProps {
  models: Model[];
  onSelect: (model: Model) => void;
  onDeploy: (model: Model) => void;
  onRollback: (model: Model) => void;
  onDelete: (model: Model) => void;
}

function ModelTable({ models, onSelect, onDeploy, onRollback, onDelete }: ModelTableProps) {
  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-2">Your Models</h3>
      <table className="min-w-full text-sm" aria-label="Model Table">
        <thead>
          <tr className="bg-neutral-200 dark:bg-neutral-800">
            <th className="px-2 py-1">Name</th>
            <th className="px-2 py-1">Version</th>
            <th className="px-2 py-1">Status</th>
            <th className="px-2 py-1">Endpoint</th>
            <th className="px-2 py-1">Resources</th>
            <th className="px-2 py-1">Actions</th>
          </tr>
        </thead>
        <tbody>
          {models.map((m: Model, i: number) => (
            <tr key={i} className="border-b border-neutral-200 dark:border-neutral-800">
              <td className="px-2 py-1 cursor-pointer underline text-blue-600" onClick={() => onSelect(m)}>{m.name}</td>
              <td className="px-2 py-1">{m.version}</td>
              <td className="px-2 py-1">{m.status}</td>
              <td className="px-2 py-1">{m.endpoint || "-"}</td>
              <td className="px-2 py-1">{m.resources}</td>
              <td className="px-2 py-1 flex gap-2">
                <button onClick={() => onDeploy(m)} className="bg-blue-600 text-white px-2 py-1 rounded">Deploy</button>
                <button onClick={() => onRollback(m)} className="bg-yellow-600 text-white px-2 py-1 rounded">Rollback</button>
                <button onClick={() => onDelete(m)} className="bg-red-600 text-white px-2 py-1 rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ModelDetailsModal({ model, onClose }: { model: Model, onClose: () => void }) {
  if (!model) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-neutral-900 rounded-lg p-8 max-w-lg w-full relative">
        <button onClick={onClose} className="absolute top-2 right-2 text-2xl">×</button>
        <h2 className="text-2xl font-bold mb-2">{model.name} v{model.version}</h2>
        <div className="mb-2">Status: <b>{model.status}</b></div>
        <div className="mb-2">Endpoint: <b>{model.endpoint || "-"}</b></div>
        <div className="mb-2">Resources: <b>{model.resources}</b></div>
        <div className="mb-2">Owner: <b>{model.owner}</b></div>
        <div className="mb-2">Tags: {model.tags?.join(", ") || "-"}</div>
        <div className="mb-2">Description: {model.description || "No description provided."}</div>
        <div className="mb-2">Uploaded: {model.uploaded}</div>
        <div className="mb-2">Logs:</div>
        <ul className="list-disc ml-6 max-h-32 overflow-y-auto">
          {model.logs.map((l, i) => <li key={i}>{l}</li>)}
        </ul>
      </div>
    </div>
  );
}

function MonitoringPanel({ models }: { models: Model[] }) {
  // Simulate monitoring data
  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-2">Deployment Monitoring</h3>
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-neutral-200 dark:bg-neutral-800">
            <th className="px-2 py-1">Model</th>
            <th className="px-2 py-1">Status</th>
            <th className="px-2 py-1">Uptime</th>
            <th className="px-2 py-1">Requests</th>
            <th className="px-2 py-1">Errors</th>
            <th className="px-2 py-1">Last Updated</th>
          </tr>
        </thead>
        <tbody>
          {models.map((m, i) => (
            <tr key={i} className="border-b border-neutral-200 dark:border-neutral-800">
              <td className="px-2 py-1">{m.name}</td>
              <td className="px-2 py-1">{m.status}</td>
              <td className="px-2 py-1">{Math.floor(Math.random()*100)}h</td>
              <td className="px-2 py-1">{Math.floor(Math.random()*10000)}</td>
              <td className="px-2 py-1">{Math.floor(Math.random()*10)}</td>
              <td className="px-2 py-1">{new Date().toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// --- Main Component ---
export default function DeployAI() {
  // --- State ---
  const [user, setUser] = useState<User>({
    id: "u1",
    name: "Alice Quantum",
    email: "alice@aisev.com",
    balance: "1000 GAAIUS",
    preferences: { darkMode: false, notifications: true },
  });
  const [preferences, setPreferences] = useState(user.preferences);
  const [models, setModels] = useState<Model[]>([{
    id: "m1",
    name: "VisionNet",
    version: "1.0.0",
    uploaded: "2025-08-01T10:00:00Z",
    status: "deployed",
    endpoint: "https://api.aisev.com/v1/visionnet",
    resources: "2xA100, 32GB RAM",
    logs: ["Deployed successfully.", "Serving requests."],
    owner: "alice@aisev.com",
    description: "Image classification model.",
    tags: ["vision", "classification"],
  }]);
  const [showModal, setShowModal] = useState(false);
  const [modalModel, setModalModel] = useState<Model | null>(null);

  // --- Preferences Handler ---
  useEffect(() => {
    setUser(u => ({ ...u, preferences }));
  }, [preferences]);

  // --- Model Actions ---
  function handleUpload(model: Model) {
    setModels(ms => [model, ...ms]);
  }
  function handleSelect(model: Model) {
    setModalModel(model);
    setShowModal(true);
  }
  function handleDeploy(model: Model) {
    setModels(ms => ms.map(m => m.id === model.id ? { ...m, status: "deployed", endpoint: `https://api.aisev.com/v1/${m.name.toLowerCase()}` } : m));
  }
  function handleRollback(model: Model) {
    setModels(ms => ms.map(m => m.id === model.id ? { ...m, status: "rolled back", endpoint: undefined } : m));
  }
  function handleDelete(model: Model) {
    setModels(ms => ms.filter(m => m.id !== model.id));
  }
  function closeModal() {
    setShowModal(false);
    setModalModel(null);
  }

  // --- Accessibility: Focus management for modal ---
  useEffect(() => {
    if (showModal) {
      const handler = (e: KeyboardEvent) => { if (e.key === "Escape") closeModal(); };
      window.addEventListener("keydown", handler);
      return () => window.removeEventListener("keydown", handler);
    }
  }, [showModal]);

  // --- Main Render ---
  return (
    <div className="flex flex-col gap-6" aria-label="AI/ML Deployment Panel">
      {/* User Account Info */}
      <UserAccount user={user} />
      {/* Settings Panel */}
      <SettingsPanel preferences={preferences} setPreferences={setPreferences} />
      {/* Model Upload */}
      <ModelUpload onUpload={handleUpload} />
      {/* Model Table */}
      <ModelTable models={models} onSelect={handleSelect} onDeploy={handleDeploy} onRollback={handleRollback} onDelete={handleDelete} />
      {/* Monitoring Panel */}
      <MonitoringPanel models={models} />
      {/* Help Section */}
      <HelpSection />
      {/* Model Details Modal */}
      {showModal && modalModel && <ModelDetailsModal model={modalModel} onClose={closeModal} />}
    </div>
  );
}