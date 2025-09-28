"use client";
import { EnterpriseFeature } from "../types";
export default function EnterpriseFeatures({ features, onToggle }: { features: EnterpriseFeature[], onToggle: (id: string) => void }) {
  return (
    <div className="p-4 bg-white dark:bg-neutral-900 rounded-lg shadow mt-4">
      <div className="font-bold mb-2">Enterprise Security & Compliance</div>
      <ul className="space-y-2">
        {features.map(f => (
          <li key={f.id} className="flex items-center gap-4">
            <span className="font-semibold capitalize">{f.type}</span>
            <span className={f.enabled ? "text-green-600" : "text-red-600"}>{f.enabled ? "Enabled" : "Disabled"}</span>
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-1 px-3 rounded" onClick={() => onToggle(f.id)}>{f.enabled ? "Disable" : "Enable"}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
