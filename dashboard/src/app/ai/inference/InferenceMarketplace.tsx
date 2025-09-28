"use client";
import { useState, useEffect, useMemo } from "react";
import { Model, Review } from "./types";
import ModelGrid from "./components/ModelGrid";
import ModelDetailsModal from "./components/ModelDetailsModal";
import EndpointInvocationModal from "./components/EndpointInvocationModal";

// --- Subcomponents ---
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
  preferences: Preferences;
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

// (Removed duplicate Preferences interface)
function SettingsPanel({ preferences, setPreferences }: { preferences: Preferences; setPreferences: React.Dispatch<React.SetStateAction<Preferences>> }) {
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
        <li>Browse and search for AI models available for inference.</li>
        <li>Filter by tags, price, rating, or owner.</li>
        <li>Invoke endpoints directly from the dashboard and view results.</li>
        <li>Review usage analytics and model performance.</li>
        <li>Leave reviews and rate models you have used.</li>
      </ul>
    </div>
  );
}

interface ModelFilterBarProps {
  filters: { tag: string; owner: string };
  setFilters: React.Dispatch<React.SetStateAction<{ tag: string; owner: string }>>;
  sort: string;
  setSort: React.Dispatch<React.SetStateAction<string>>;
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
}
function ModelFilterBar({ filters, setFilters, sort, setSort, search, setSearch }: ModelFilterBarProps) {
  return (
    <div className="flex flex-wrap gap-4 items-center mb-4">
      <input type="text" placeholder="Search models..." value={search} onChange={e => setSearch(e.target.value)} className="rounded border p-2 w-48" />
      <select value={filters.tag} onChange={e => setFilters(f => ({ ...f, tag: e.target.value }))} className="rounded border p-2">
        <option value="">All Tags</option>
        <option value="vision">Vision</option>
        <option value="nlp">NLP</option>
        <option value="audio">Audio</option>
        <option value="tabular">Tabular</option>
      </select>
      <select value={filters.owner} onChange={e => setFilters(f => ({ ...f, owner: e.target.value }))} className="rounded border p-2">
        <option value="">All Owners</option>
        <option value="alice@aisev.com">alice@aisev.com</option>
        <option value="bob@aisev.com">bob@aisev.com</option>
      </select>
      <select value={sort} onChange={e => setSort(e.target.value)} className="rounded border p-2">
        <option value="">Sort By</option>
        <option value="price">Price</option>
        <option value="rating">Rating</option>
        <option value="usage">Usage</option>
      </select>
    </div>
  );
}


function AnalyticsPanel({ models }: { models: Model[] }) {
  // Simulate analytics data
  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold mb-2">Marketplace Analytics</h3>
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-neutral-200 dark:bg-neutral-800">
            <th className="px-2 py-1">Model</th>
            <th className="px-2 py-1">Usage</th>
            <th className="px-2 py-1">Revenue</th>
            <th className="px-2 py-1">Avg. Rating</th>
          </tr>
        </thead>
        <tbody>
          {models.map((m, i) => (
            <tr key={i} className="border-b border-neutral-200 dark:border-neutral-800">
              <td className="px-2 py-1">{m.name}</td>
              <td className="px-2 py-1">{m.usage}</td>
              <td className="px-2 py-1">{(parseFloat(m.price) * m.usage).toFixed(2)} GAAIUS</td>
              <td className="px-2 py-1">{m.rating}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// --- Main Component ---
export default function InferenceMarketplace() {
  // --- State ---
  const [user, setUser] = useState<User>({
    id: "u1",
    name: "Alice Quantum",
    email: "alice@aisev.com",
    balance: "1000 GAAIUS",
    preferences: { darkMode: false, notifications: true },
  });
  const [preferences, setPreferences] = useState<Preferences>(user.preferences);
  const [models, setModels] = useState<Model[]>([{
    id: "m1",
    name: "VisionNet",
    description: "Image classification model.",
    owner: "alice@aisev.com",
    endpoint: "https://api.aisev.com/v1/visionnet",
    price: "0.01",
    tags: ["vision", "classification"],
    rating: 4.8,
    reviews: [
      { user: "bob@aisev.com", rating: 5, comment: "Great results!", date: "2025-08-01" },
      { user: "carol@aisev.com", rating: 4, comment: "Fast and accurate.", date: "2025-08-02" },
    ],
    usage: 1200,
    status: "active",
  }, {
    id: "m2",
    name: "TextGenXL",
    description: "Large language model for text generation.",
    owner: "bob@aisev.com",
    endpoint: "https://api.aisev.com/v1/textgenxl",
    price: "0.05",
    tags: ["nlp", "generation"],
    rating: 4.5,
    reviews: [
      { user: "alice@aisev.com", rating: 5, comment: "Very creative!", date: "2025-08-03" },
    ],
    usage: 800,
    status: "active",
  }]);
  const [filters, setFilters] = useState({ tag: "", owner: "" });
  const [sort, setSort] = useState("");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalModel, setModalModel] = useState<Model | null>(null);
  const [showInvoke, setShowInvoke] = useState(false);
  const [invokeModel, setInvokeModel] = useState<Model | null>(null);

  // --- Preferences Handler ---
  useEffect(() => {
    setUser(u => ({ ...u, preferences }));
  }, [preferences]);

  // --- Filtering, Sorting, Search ---
  const filteredModels = useMemo(() => {
    let res = models;
    if (filters.tag) res = res.filter(m => m.tags.includes(filters.tag));
    if (filters.owner) res = res.filter(m => m.owner === filters.owner);
    if (search) res = res.filter(m => m.name.toLowerCase().includes(search.toLowerCase()));
    if (sort === "price") res = [...res].sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
    if (sort === "rating") res = [...res].sort((a, b) => b.rating - a.rating);
    if (sort === "usage") res = [...res].sort((a, b) => b.usage - a.usage);
    return res;
  }, [models, filters, sort, search]);

  // --- Model Actions ---
  function handleSelect(model: Model) {
    setModalModel(model);
    setShowModal(true);
  }
  function handleReview(r: Review) {
    setModels(ms => ms.map(m => m.id === modalModel?.id ? { ...m, reviews: [r, ...m.reviews], rating: ((m.rating * m.reviews.length + r.rating) / (m.reviews.length + 1)) } : m));
  }
  function closeModal() {
    setShowModal(false);
    setModalModel(null);
  }
  function handleInvoke(model: Model) {
    setInvokeModel(model);
    setShowInvoke(true);
  }
  function closeInvoke() {
    setShowInvoke(false);
    setInvokeModel(null);
  }

  // --- Accessibility: Focus management for modals ---
  useEffect(() => {
    if (showModal || showInvoke) {
      const handler = (e: KeyboardEvent) => { if (e.key === "Escape") { if (showModal) closeModal(); if (showInvoke) closeInvoke(); } };
      window.addEventListener("keydown", handler);
      return () => window.removeEventListener("keydown", handler);
    }
  }, [showModal, showInvoke]);

  // --- Main Render ---
  return (
    <div className="flex flex-col gap-6" aria-label="Inference Marketplace">
      {/* User Account Info */}
      <UserAccount user={user} />
      {/* Settings Panel */}
      <SettingsPanel preferences={preferences} setPreferences={setPreferences} />
      {/* Filter, Sort, Search Bar */}
      <ModelFilterBar filters={filters} setFilters={setFilters} sort={sort} setSort={setSort} search={search} setSearch={setSearch} />
  {/* Model Grid */}
  <ModelGrid models={filteredModels} onSelect={handleSelect} onInvoke={handleInvoke} />
  {/* Analytics Panel */}
      <AnalyticsPanel models={models} />
      {/* Help Section */}
      <HelpSection />
  {/* Model Details Modal */}
  {showModal && modalModel && <ModelDetailsModal model={modalModel} onClose={closeModal} onReview={handleReview} />}
  {/* Endpoint Invocation Modal */}
  {showInvoke && invokeModel && <EndpointInvocationModal model={invokeModel} onClose={closeInvoke} />}
    </div>
  );
}