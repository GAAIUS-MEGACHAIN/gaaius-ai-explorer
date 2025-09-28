"use client";
import { GPU } from "../types";
import { useState } from "react";
export default function RentGPUModal({ gpu, onClose, onRent }: { gpu: GPU, onClose: () => void, onRent: (duration: number) => void }) {
  const [duration, setDuration] = useState(1);
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-neutral-900 rounded-lg p-8 max-w-md w-full relative">
        <button onClick={onClose} className="absolute top-2 right-2 text-2xl">×</button>
        <h2 className="text-2xl font-bold mb-4">Rent {gpu.name}</h2>
        <div className="mb-4">Specs: {gpu.specs}</div>
        <div className="mb-4">Provider: {gpu.provider}</div>
        <div className="mb-4">Price/hr: {gpu.pricePerHour} GAAIUS</div>
        <label className="block mb-2">Duration (hours):</label>
        <input type="number" min={1} max={168} value={duration} onChange={e => setDuration(Number(e.target.value))} className="rounded border p-2 w-24 mb-4" />
        <div className="mb-4">Total: <b>{(gpu.pricePerHour * duration).toFixed(2)} GAAIUS</b></div>
        <button onClick={() => onRent(duration)} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg">Confirm Rental</button>
      </div>
    </div>
  );
}
