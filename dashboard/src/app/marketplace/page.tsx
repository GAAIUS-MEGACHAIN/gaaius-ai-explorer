"use client";

export default function MarketplacePage() {
  return (
    <main className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-cyan-400">GAAIUS Marketplace</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-white mb-2">AI Models</h2>
          <p className="text-gray-300 mb-4">Browse, download, and deploy open-source and proprietary AI models.</p>
          <a href="/ai_models" className="text-cyan-400 hover:underline">Go to AI Model Registry →</a>
        </div>
        <div className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-white mb-2">Datasets</h2>
          <p className="text-gray-300 mb-4">Access high-quality datasets for training and research.</p>
          <a href="#" className="text-cyan-400 hover:underline">Browse Datasets →</a>
        </div>
        <div className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-white mb-2">GPU Offers</h2>
          <p className="text-gray-300 mb-4">Rent GPU compute from trusted providers.</p>
          <a href="/gpu" className="text-cyan-400 hover:underline">Browse GPU Marketplace →</a>
        </div>
        <div className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-semibold text-white mb-2">CPU/Compute Offers</h2>
          <p className="text-gray-300 mb-4">Rent high-performance CPU compute nodes.</p>
          <a href="/compute" className="text-cyan-400 hover:underline">Browse Compute Marketplace →</a>
        </div>
      </div>
    </main>
  );
}
