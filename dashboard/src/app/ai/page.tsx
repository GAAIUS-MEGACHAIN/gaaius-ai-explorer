"use client";
import { useState } from "react";
//// @ts-expect-error - Dynamic import for client component, type mismatch is expected and safe for this usage (commented out to resolve unused directive lint error)
import GPURental from "./gpu/GPURental";
//// @ts-expect-error - Dynamic import for client component, type mismatch is expected and safe for this usage (commented out to resolve unused directive lint error)
import DeployAI from "./deploy/DeployAI";
//// @ts-expect-error - Dynamic import for client component, type mismatch is expected and safe for this usage (commented out to resolve unused directive lint error)
import InferenceMarketplace from "./inference/InferenceMarketplace";
//// @ts-expect-error - Dynamic import for client component, type mismatch is expected and safe for this usage (commented out to resolve unused directive lint error)
import StorageCompute from "./storage/StorageCompute";

const TABS = [
  { key: "gpu", label: "GPU Rental" },
  { key: "deploy", label: "AI/ML Deployment" },
  { key: "inference", label: "Inference Marketplace" },
  { key: "storage", label: "Storage/Compute" },
];

export default function AIServicesPage() {
  const [tab, setTab] = useState("gpu");
  return (
    <div className="min-h-screen w-full flex flex-col gap-8 p-6 sm:p-10 bg-neutral-50 dark:bg-neutral-950">
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">AI Services</h1>
      <div className="flex gap-2 mb-6">
        {TABS.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`py-2 px-4 rounded-lg font-semibold ${tab === t.key ? "bg-blue-600 text-white" : "bg-neutral-200 dark:bg-neutral-800 text-neutral-900 dark:text-white"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div>
        {tab === "gpu" && <GPURental />}
        {tab === "deploy" && <DeployAI />}
        {tab === "inference" && <InferenceMarketplace />}
        {tab === "storage" && <StorageCompute />}
      </div>
    </div>
  );
}
