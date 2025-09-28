import React from 'react';
import { ModelDeploymentDetailsModalProps } from '../types';

const ModelDeploymentDetailsModal: React.FC<ModelDeploymentDetailsModalProps> = ({ model, onClose }) => (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white p-6 rounded-lg shadow-lg max-w-lg w-full">
      <h2 className="font-bold text-lg mb-2">Model Deployment Details</h2>
      <pre className="text-xs bg-gray-100 p-2 rounded mb-4">{JSON.stringify(model, null, 2)}</pre>
      <button className="btn btn-primary" onClick={onClose}>Close</button>
    </div>
  </div>
);

export default ModelDeploymentDetailsModal;
