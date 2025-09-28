"use client";
import { TokenDeployment } from "../types";
export default function TokenContractManager({ deployment, onAction }: { deployment: TokenDeployment, onAction: (action: string) => void }) {
  return (
    <div className="p-4 bg-white dark:bg-neutral-900 rounded-lg shadow mt-4">
      <div className="font-bold text-lg mb-2">Smart Contract Management</div>
      <div>Contract Address: <span className="font-mono">{deployment.address}</span></div>
      <div className="flex gap-2 mt-2">
        <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded" onClick={() => onAction("mint")}>Mint</button>
        <button className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded" onClick={() => onAction("burn")}>Burn</button>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded" onClick={() => onAction("pause")}>Pause</button>
        <button className="bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-2 px-4 rounded" onClick={() => onAction("upgrade")}>Upgrade</button>
      </div>
    </div>
  );
}
