"use client";
export default function TokenAutoListing({ address, symbol }: { address: string, symbol: string }) {
  return (
    <div className="p-4 bg-white dark:bg-neutral-900 rounded-lg shadow mt-4">
      <div className="font-bold text-lg mb-2">Auto-Listing</div>
      <div>Your token <b>{symbol}</b> is being auto-listed in the wallet and DEX.</div>
      <div>Contract Address: <span className="font-mono">{address}</span></div>
      <div className="text-green-600 mt-2">Auto-listing in progress...</div>
    </div>
  );
}
