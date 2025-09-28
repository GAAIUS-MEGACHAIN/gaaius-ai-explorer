"use client";
import ModelCard from "./ModelCard";
import { Model } from "../types";
export default function ModelGrid({ models, onSelect, onInvoke }: { models: Model[], onSelect: (m: Model) => void, onInvoke: (m: Model) => void }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {models.map((m, i) => <ModelCard key={i} model={m} onSelect={onSelect} onInvoke={onInvoke} />)}
    </div>
  );
}
