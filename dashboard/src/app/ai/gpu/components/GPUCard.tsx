"use client";
import { GPU } from "../types";
export default function GPUCard({ gpu, onSelect, onRent }: { gpu: GPU, onSelect: (g: GPU) => void, onRent: (g: GPU) => void }) {
  return (
    <div className="bg-white dark:bg-neutral-900 rounded-lg shadow-md p-6 flex flex-col gap-2 hover:shadow-xl transition cursor-pointer" onClick={() => onSelect(gpu)}>
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold">{gpu.name}</h3>
        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300">{gpu.status}</span>
      </div>
      <div className="text-neutral-600 dark:text-neutral-300 text-sm">{gpu.specs}</div>
      <div className="flex flex-wrap gap-1 mt-2">
        <span className="bg-neutral-200 dark:bg-neutral-800 text-xs px-2 py-0.5 rounded">Provider: {gpu.provider}</span>
      </div>
      <div className="flex items-center justify-between mt-2">
        <span className="text-sm font-semibold">Price/hr: {gpu.pricePerHour} GAAIUS</span>
        <span className="text-sm">Rating: {gpu.rating} / 5</span>
      </div>
      <button className="mt-3 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg" onClick={e => { e.stopPropagation(); onRent(gpu); }}>Rent</button>
    </div>
  );
}
