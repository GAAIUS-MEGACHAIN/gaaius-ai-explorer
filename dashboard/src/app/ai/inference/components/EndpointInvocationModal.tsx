"use client";
import { useState } from "react";
import { Model } from "../types";
export default function EndpointInvocationModal({ model, onClose }: { model: Model, onClose: () => void }) {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [status, setStatus] = useState("");
  async function handleInvoke() {
    setStatus("Invoking...");
    // Simulate API call
    setTimeout(() => {
      setResult(`Result for input: ${input}`);
      setStatus("");
    }, 1200);
  }
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-neutral-900 rounded-lg p-8 max-w-lg w-full relative">
        <button onClick={onClose} className="absolute top-2 right-2 text-2xl">×</button>
        <h2 className="text-2xl font-bold mb-2">Invoke {model.name}</h2>
        <input type="text" placeholder="Input data (JSON)" value={input} onChange={e => setInput(e.target.value)} className="rounded border p-2 w-full mb-2" />
        <button onClick={handleInvoke} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg">Invoke</button>
        {status && <span className="ml-2 text-sm">{status}</span>}
        {result && <div className="mt-4 p-2 bg-neutral-100 dark:bg-neutral-800 rounded">{result}</div>}
      </div>
    </div>
  );
}
