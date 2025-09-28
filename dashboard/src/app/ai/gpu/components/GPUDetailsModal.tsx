"use client";
import { GPU } from "../types";
export default function GPUDetailsModal({ gpu, onClose }: { gpu: GPU, onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-neutral-900 rounded-lg p-8 max-w-lg w-full relative">
        <button onClick={onClose} className="absolute top-2 right-2 text-2xl">×</button>
        <h2 className="text-2xl font-bold mb-2">{gpu.name}</h2>
        <div className="mb-2">Specs: {gpu.specs}</div>
        <div className="mb-2">Provider: {gpu.provider}</div>
        <div className="mb-2">Price/hr: {gpu.pricePerHour} GAAIUS</div>
        <div className="mb-2">Status: {gpu.status}</div>
        <div className="mb-2">Rating: {gpu.rating} / 5</div>
        <div className="mb-2">Reviews:</div>
        <ul className="list-disc ml-6 max-h-32 overflow-y-auto">
          {gpu.reviews.map((r, i) => <li key={i}><b>{r.user}</b> ({r.rating}/5): {r.comment} <span className="text-xs text-neutral-500">{r.date}</span></li>)}
        </ul>
      </div>
    </div>
  );
}
