"use client";
import { useState } from "react";
export default function TokenWizardAIHelper({ onSuggest }: { onSuggest: (suggestion: string) => void }) {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  async function handleSuggest() {
    setLoading(true);
    // Simulate AI suggestion
    setTimeout(() => {
      onSuggest(`AI Suggestion for: ${prompt}`);
      setLoading(false);
    }, 1200);
  }
  return (
    <div className="mb-4">
      <label className="block font-semibold">AI Tokenomics Assistant</label>
      <div className="flex gap-2">
        <input type="text" className="w-full border rounded p-2" value={prompt} onChange={e => setPrompt(e.target.value)} placeholder="Describe your project or ask for tokenomics help..." />
        <button onClick={handleSuggest} className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-4 rounded" disabled={loading}>{loading ? "Thinking..." : "Ask AI"}</button>
      </div>
    </div>
  );
}
