"use client";

export default function StoragePage() {
  return (
    <main className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-cyan-400">Decentralized Storage</h1>
      <div className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-white mb-2">Upload File</h2>
        <input type="file" className="mb-4" />
        <button className="px-4 py-2 rounded-xl bg-blue-600 text-white">Upload</button>
        <h2 className="text-xl font-semibold text-white mb-6 mt-8">Your Files</h2>
        <ul className="text-gray-300">
          <li>model-bert-base.bin <span className="text-xs text-gray-500">(12.3MB)</span></li>
          <li>dataset-v1.csv <span className="text-xs text-gray-500">(2.1MB)</span></li>
        </ul>
      </div>
    </main>
  );
}
