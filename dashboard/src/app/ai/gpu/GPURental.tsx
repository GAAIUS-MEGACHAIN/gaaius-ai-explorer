"use client";
import { useState, useEffect, useMemo } from "react";
import Image from "next/image";

// --- Types ---
interface GPU {
  id: string;
  name: string;
  vram: number;
  price: string;
  location: string;
  status: string;
  description?: string;
  provider?: string;
  rating?: number;
  features?: string[];
  imageUrl?: string;
}

interface Rental {
  id: string;
  gpuId: string;
  gpuName: string;
  start: string;
  end: string;
  duration: number;
  price: string;
  status: string;
}

interface Preferences {
  darkMode: boolean;
  notifications: boolean;
  [key: string]: boolean;
}
interface User {
  id: string;
  name: string;
  email: string;
  balance: string;
  rentals: Rental[];
  preferences: Preferences;
}

interface GPUFilterBarProps {
  filters: { status: string; location: string };
  setFilters: React.Dispatch<React.SetStateAction<{ status: string; location: string }>>;
  sort: string;
  setSort: React.Dispatch<React.SetStateAction<string>>;
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
}

// --- Subcomponents ---
function GPUFilterBar({ filters, setFilters, sort, setSort, search, setSearch }: GPUFilterBarProps) {
  return (
    <div className="flex flex-wrap gap-4 items-center mb-4">
      <input type="text" placeholder="Search GPUs..." value={search} onChange={e => setSearch(e.target.value)} className="rounded border p-2 w-48" />
      <select value={filters.status} onChange={e => setFilters(f => ({ ...f, status: e.target.value }))} className="rounded border p-2">
        <option value="">All Status</option>
        <option value="available">Available</option>
        <option value="busy">Busy</option>
      </select>
      <select value={filters.location} onChange={e => setFilters(f => ({ ...f, location: e.target.value }))} className="rounded border p-2">
        <option value="">All Locations</option>
        <option value="US-East">US-East</option>
        <option value="EU-West">EU-West</option>
        <option value="Asia">Asia</option>
      </select>
      <select value={sort} onChange={e => setSort(e.target.value)} className="rounded border p-2">
        <option value="">Sort By</option>
        <option value="price">Price</option>
        <option value="vram">VRAM</option>
        <option value="rating">Rating</option>
      </select>
    </div>
  );
}

function GPUDetailsModal({ gpu, onClose }: { gpu: GPU, onClose: () => void }) {
  if (!gpu) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-neutral-900 rounded-lg p-8 max-w-lg w-full relative">
        <button onClick={onClose} className="absolute top-2 right-2 text-2xl">×</button>
        <h2 className="text-2xl font-bold mb-2">{gpu.name}</h2>
        {gpu.imageUrl && (
          <Image src={gpu.imageUrl} alt={gpu.name} width={400} height={160} className="w-full h-40 object-contain mb-4" />
        )}
        <div className="mb-2">VRAM: <b>{gpu.vram} GB</b></div>
        <div className="mb-2">Location: <b>{gpu.location}</b></div>
        <div className="mb-2">Provider: <b>{gpu.provider || "Unknown"}</b></div>
        <div className="mb-2">Price: <b>{gpu.price}/hr</b></div>
        <div className="mb-2">Status: <b>{gpu.status}</b></div>
        <div className="mb-2">Rating: <b>{gpu.rating || "N/A"}</b></div>
        <div className="mb-2">Features: {gpu.features?.join(", ") || "-"}</div>
        <div className="mb-2">Description: {gpu.description || "No description provided."}</div>
      </div>
    </div>
  );
}

function RentalHistory({ rentals }: { rentals: Rental[] }) {
  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold mb-2">Rental History</h3>
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-neutral-200 dark:bg-neutral-800">
            <th className="px-2 py-1">GPU</th>
            <th className="px-2 py-1">Start</th>
            <th className="px-2 py-1">End</th>
            <th className="px-2 py-1">Duration</th>
            <th className="px-2 py-1">Price</th>
            <th className="px-2 py-1">Status</th>
          </tr>
        </thead>
        <tbody>
          {rentals.map((r, i) => (
            <tr key={i} className="border-b border-neutral-200 dark:border-neutral-800">
              <td className="px-2 py-1">{r.gpuName}</td>
              <td className="px-2 py-1">{r.start}</td>
              <td className="px-2 py-1">{r.end}</td>
              <td className="px-2 py-1">{r.duration}h</td>
              <td className="px-2 py-1">{r.price}</td>
              <td className="px-2 py-1">{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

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
  preferences: Preferences;
  setPreferences: React.Dispatch<React.SetStateAction<Preferences>>;
}
function SettingsPanel({ preferences, setPreferences }: SettingsPanelProps) {
  return (
    <div className="mb-6">
      <h3 className="text-lg font-semibold mb-2">Settings</h3>
      <label className="flex items-center gap-2 mb-2">
        <input type="checkbox" checked={preferences.darkMode} onChange={e => setPreferences(p => ({ ...p, darkMode: e.target.checked }))} />
        Dark Mode
      </label>
      <label className="flex items-center gap-2 mb-2">
        <input type="checkbox" checked={preferences.notifications} onChange={e => setPreferences(p => ({ ...p, notifications: e.target.checked }))} />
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
        <li>To rent a GPU, select from the list, choose duration, and click <b>Rent GPU</b>.</li>
        <li>Use filters and search to find the best GPU for your needs.</li>
        <li>Check your rental history and account balance below.</li>
        <li>Contact support for billing or technical issues.</li>
      </ul>
    </div>
  );
}

// --- Main Component ---
export default function GPURental() {
  // --- State ---
  const [gpus, setGpus] = useState<GPU[]>([]);
  const [selected, setSelected] = useState<string>("");
  const [duration, setDuration] = useState(1);
  const [status, setStatus] = useState("");
  const [filters, setFilters] = useState({ status: "", location: "" });
  const [sort, setSort] = useState("");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalGPU, setModalGPU] = useState<GPU | null>(null);
  const [user, setUser] = useState<User>({
    id: "u1",
    name: "Alice Quantum",
    email: "alice@aisev.com",
    balance: "1000 GAAIUS",
    rentals: [],
    preferences: { darkMode: false, notifications: true },
  });
  const [preferences, setPreferences] = useState<Preferences>(user.preferences);

  // --- Fetch GPUs ---
  useEffect(() => {
    fetch("/ai/api/gpu/list").then(r => r.json()).then(d => {
      setGpus(d.gpus);
      if (d.gpus.length > 0) setSelected(d.gpus[0].id);
    });
    // Simulate rental history
    setUser(u => ({ ...u, rentals: [
      { id: "r1", gpuId: "1", gpuName: "NVIDIA A100", start: "2025-08-01 10:00", end: "2025-08-01 18:00", duration: 8, price: "20 GAAIUS", status: "completed" },
      { id: "r2", gpuId: "2", gpuName: "NVIDIA H100", start: "2025-08-10 09:00", end: "2025-08-10 21:00", duration: 12, price: "38.4 GAAIUS", status: "completed" },
      { id: "r3", gpuId: "3", gpuName: "RTX 4090", start: "2025-08-20 12:00", end: "2025-08-20 16:00", duration: 4, price: "4.4 GAAIUS", status: "active" },
    ] }));
  }, []);

  // --- Filtering, Sorting, Search ---
  const filteredGpus = useMemo<GPU[]>(() => {
    let res = gpus;
    if (filters.status) res = res.filter(g => g.status === filters.status);
    if (filters.location) res = res.filter(g => g.location === filters.location);
    if (search) res = res.filter(g => g.name.toLowerCase().includes(search.toLowerCase()));
    if (sort === "price") res = [...res].sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
    if (sort === "vram") res = [...res].sort((a, b) => b.vram - a.vram);
    if (sort === "rating") res = [...res].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    return res;
  }, [gpus, filters, sort, search]);

  // --- Rental Handler ---
  async function handleRent() {
    setStatus("Renting...");
    try {
      const res = await fetch("/ai/api/gpu/rent", {
        method: "POST",
        body: JSON.stringify({ id: selected, duration }),
      });
      if (res.ok) {
        setStatus("GPU rented!");
        // Simulate rental update
        setUser(u => ({ ...u, rentals: [
          ...u.rentals,
          { id: `r${u.rentals.length+1}`, gpuId: selected, gpuName: gpus.find(g => g.id === selected)?.name || "", start: "2025-08-24 10:00", end: "2025-08-24 18:00", duration, price: "10 GAAIUS", status: "active" }
        ] }));
      } else {
        setStatus("Failed to rent");
      }
    } catch (e: unknown) {
      let msg = "";
      if (typeof e === "object" && e && "message" in e && typeof (e as { message?: string }).message === "string") {
        msg = (e as { message: string }).message;
      } else {
        msg = String(e);
      }
      setStatus("Error: " + msg);
    }
  }

  // --- GPU Details Modal Handler ---
  function openModal(gpu: GPU) {
    setModalGPU(gpu);
    setShowModal(true);
  }
  function closeModal() {
    setShowModal(false);
    setModalGPU(null);
  }

  // --- Preferences Handler ---
  useEffect(() => {
    setUser(u => ({ ...u, preferences }));
  }, [preferences]);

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
    <div className="flex flex-col gap-6" aria-label="GPU Rental Marketplace">
      {/* User Account Info */}
      <UserAccount user={user} />
      {/* Settings Panel */}
      <SettingsPanel preferences={preferences} setPreferences={setPreferences} />
      {/* Filter, Sort, Search Bar */}
      <GPUFilterBar filters={filters} setFilters={setFilters} sort={sort} setSort={setSort} search={search} setSearch={setSearch} />
      {/* GPU Selection and Rental */}
      <div className="flex gap-4 items-center">
        <select value={selected} onChange={e => setSelected(e.target.value)} className="rounded border p-2" aria-label="Select GPU">
          {filteredGpus.map(g => <option key={g.id} value={g.id}>{g.name} ({g.vram}GB, {g.price}/hr)</option>)}
        </select>
        <input type="number" min={1} max={168} value={duration} onChange={e => setDuration(Number(e.target.value))} className="rounded border p-2 w-24" aria-label="Rental Duration" />
        <span>hours</span>
        <button onClick={handleRent} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg" aria-label="Rent GPU">Rent GPU</button>
        {status && <span className="ml-2 text-sm" role="status">{status}</span>}
      </div>
      {/* Available GPUs Table */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-2">Available GPUs</h3>
        <table className="min-w-full text-sm" aria-label="Available GPUs">
          <thead>
            <tr className="bg-neutral-200 dark:bg-neutral-800">
              <th className="px-2 py-1">Name</th>
              <th className="px-2 py-1">VRAM</th>
              <th className="px-2 py-1">Price/hr</th>
              <th className="px-2 py-1">Location</th>
              <th className="px-2 py-1">Status</th>
              <th className="px-2 py-1">Details</th>
            </tr>
          </thead>
          <tbody>
            {filteredGpus.map((g, i) => (
              <tr key={i} className="border-b border-neutral-200 dark:border-neutral-800">
                <td className="px-2 py-1">{g.name}</td>
                <td className="px-2 py-1">{g.vram} GB</td>
                <td className="px-2 py-1">{g.price}</td>
                <td className="px-2 py-1">{g.location}</td>
                <td className="px-2 py-1">{g.status}</td>
                <td className="px-2 py-1">
                  <button onClick={() => openModal(g)} className="underline text-blue-600">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Rental History */}
      <RentalHistory rentals={user.rentals} />
      {/* Help Section */}
      <HelpSection />
      {/* GPU Details Modal */}
      {showModal && modalGPU && <GPUDetailsModal gpu={modalGPU} onClose={closeModal} />}
    </div>
  );
}
