import React from 'react';
import { DeploymentStatusProps } from '../types';

const DeploymentStatus: React.FC<DeploymentStatusProps> = ({ status, logs, onViewLogs }) => (
  <div className="p-4 border rounded-lg bg-gray-50">
    <h3 className="font-bold">Deployment Status: {status}</h3>
    <button onClick={onViewLogs} className="btn btn-secondary mt-2">View Logs</button>
    {logs && <pre className="mt-2 text-xs bg-black text-green-400 p-2 rounded">{logs}</pre>}
  </div>
);

export default DeploymentStatus;
