"use client";
import { Model } from "../types";
export default function ModelCard({ model, onSelect, onInvoke }: { model: Model, onSelect: (m: Model) => void, onInvoke: (m: Model) => void }) {
  return (
    <div className="p-4 bg-white dark:bg-neutral-900 rounded-lg shadow flex flex-col gap-2 w-80">
      <div className="font-bold text-lg cursor-pointer underline text-blue-600" onClick={() => onSelect(model)}>{model.name}</div>
      <div className="text-sm text-neutral-600 dark:text-neutral-300">{model.description}</div>
      <div className="flex gap-2 flex-wrap text-xs">
        {model.tags.map((t: string, i: number) => <span key={i} className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 px-2 py-1 rounded">{t}</span>)}
      </div>
      <div>Owner: <span className="font-mono">{model.owner}</span></div>
      <div>Price: <b>{model.price}</b></div>
      <div>Rating: <b>{model.rating}</b> / 5</div>
      <div>Usage: {model.usage}</div>
      <button onClick={() => onInvoke(model)} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg mt-2">Invoke Endpoint</button>
    </div>
  );
}
