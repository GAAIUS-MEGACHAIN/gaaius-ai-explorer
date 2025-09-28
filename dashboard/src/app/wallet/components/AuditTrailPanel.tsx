"use client";
import React, { useEffect, useState } from 'react';

interface AuditEntry {
  time: string;
  action: string;
  details: string;
}

interface AuditTrailPanelProps {
  address: string;
}

const AuditTrailPanel: React.FC<AuditTrailPanelProps> = ({ address }) => {
  const [audit, setAudit] = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!address) return;
    setLoading(true);
    fetch(`/security/api/audit-trail?address=${address}`)
      .then(r => r.json())
      .then((d: { audit?: AuditEntry[] }) => setAudit(d.audit || []))
      .finally(() => setLoading(false));
  }, [address]);

  return (
    <div className="p-4 border rounded-lg bg-gray-50">
      <h3 className="font-bold mb-2">Audit Trail</h3>
      {loading ? <div>Loading...</div> : (
        <ul className="text-xs">
          {audit.map((entry, i) => (
            <li key={i}>{entry.time} - {entry.action} - {entry.details}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AuditTrailPanel;
