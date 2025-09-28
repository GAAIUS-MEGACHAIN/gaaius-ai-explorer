"use client";
import { useState } from "react";
import { TokenWizardForm } from "../types";

const governanceTemplates = [
  { value: "none", label: "None" },
  { value: "simple-dao", label: "Simple DAO" },
  { value: "quadratic-voting", label: "Quadratic Voting DAO" },
  { value: "timelock", label: "Timelock DAO" },
];

export default function TokenWizardFormComponent({ onSubmit }: { onSubmit: (form: TokenWizardForm) => void }) {
  const [form, setForm] = useState<TokenWizardForm>({
    name: "",
    symbol: "",
    decimals: 18,
    supply: 1000000,
    burnable: true,
    mintable: true,
    governanceTemplate: "none",
    aiTokenomics: "",
    fee: 0.1,
    dynamicPricing: false,
  });
  return (
    <form className="space-y-4" onSubmit={e => { e.preventDefault(); onSubmit(form); }}>
      <div>
        <label className="block font-semibold">Token Name</label>
        <input type="text" className="w-full border rounded p-2" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
      </div>
      <div>
        <label className="block font-semibold">Symbol</label>
        <input type="text" className="w-full border rounded p-2" value={form.symbol} onChange={e => setForm(f => ({ ...f, symbol: e.target.value.toUpperCase() }))} maxLength={8} required />
      </div>
      <div>
        <label className="block font-semibold">Decimals</label>
        <input type="number" className="w-full border rounded p-2" value={form.decimals} min={0} max={36} onChange={e => setForm(f => ({ ...f, decimals: Number(e.target.value) }))} required />
      </div>
      <div>
        <label className="block font-semibold">Initial Supply</label>
        <input type="number" className="w-full border rounded p-2" value={form.supply} min={1} onChange={e => setForm(f => ({ ...f, supply: Number(e.target.value) }))} required />
      </div>
      <div className="flex gap-4">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={form.burnable} onChange={e => setForm(f => ({ ...f, burnable: e.target.checked }))} /> Burnable
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={form.mintable} onChange={e => setForm(f => ({ ...f, mintable: e.target.checked }))} /> Mintable
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={form.dynamicPricing} onChange={e => setForm(f => ({ ...f, dynamicPricing: e.target.checked }))} /> Dynamic Pricing
        </label>
      </div>
      <div>
        <label className="block font-semibold">Governance/DAO Template</label>
        <select className="w-full border rounded p-2" value={form.governanceTemplate} onChange={e => setForm(f => ({ ...f, governanceTemplate: e.target.value }))}>
          {governanceTemplates.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </div>
      <div>
        <label className="block font-semibold">AI-Assisted Tokenomics</label>
        <textarea className="w-full border rounded p-2" value={form.aiTokenomics} onChange={e => setForm(f => ({ ...f, aiTokenomics: e.target.value }))} placeholder="Describe your tokenomics or let AI suggest..." />
      </div>
      <div>
        <label className="block font-semibold">Creation Fee (in native coin)</label>
        <input type="number" className="w-full border rounded p-2" value={form.fee} min={0} step={0.01} onChange={e => setForm(f => ({ ...f, fee: Number(e.target.value) }))} required />
      </div>
      <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded">Create Token</button>
    </form>
  );
}
