"use client";
import { TokenDeployment } from "../types";
export default function TokenDeploymentStatus({ deployment }: { deployment: TokenDeployment }) {
  return (
    <div className="p-4 bg-white dark:bg-neutral-900 rounded-lg shadow mt-4">
      <div className="font-bold text-lg mb-2">Deployment Status</div>
      <div>Status: <b>{deployment.status}</b></div>
      <div>Contract Address: <span className="font-mono">{deployment.address}</span></div>
      <div>Owner: {deployment.owner}</div>
      <div>Created: {deployment.created}</div>
      <div>Contract Type: {deployment.contractType}</div>
      {deployment.txHash && <div>Tx Hash: <span className="font-mono">{deployment.txHash}</span></div>}
    </div>
  );
}
