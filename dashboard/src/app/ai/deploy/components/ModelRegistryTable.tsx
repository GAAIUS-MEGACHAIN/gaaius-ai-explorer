import React from 'react';
import { ModelRegistryTableProps } from '../types';

const ModelRegistryTable: React.FC<ModelRegistryTableProps> = ({ models, onSelect }) => (
  <table className="min-w-full divide-y divide-gray-200">
    <thead>
      <tr>
        <th>Name</th>
        <th>Version</th>
        <th>Framework</th>
        <th>Status</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      {models.map((model) => (
        <tr key={model.id}>
          <td>{model.name}</td>
          <td>{model.version}</td>
          <td>{model.framework}</td>
          <td>{model.status}</td>
          <td>
            <button className="btn btn-xs btn-info" onClick={() => onSelect(model)}>Details</button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default ModelRegistryTable;
