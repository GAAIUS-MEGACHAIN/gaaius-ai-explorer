import React from 'react';
import { StorageMarketplaceTableProps } from '../types';

const StorageMarketplaceTable: React.FC<StorageMarketplaceTableProps> = ({ offers, onSelect }) => (
  <table className="min-w-full divide-y divide-gray-200">
    <thead>
      <tr>
        <th>Provider</th>
        <th>Capacity (GB)</th>
        <th>Price/GB</th>
        <th>Location</th>
        <th>Redundancy</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      {offers.map((offer) => (
        <tr key={offer.id}>
          <td>{offer.provider}</td>
          <td>{offer.capacity}</td>
          <td>{offer.price}</td>
          <td>{offer.location}</td>
          <td>{offer.redundancy}</td>
          <td>
            <button className="btn btn-xs btn-info" onClick={() => onSelect(offer)}>Details</button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default StorageMarketplaceTable;
