
"use client";
import { useEffect, useState } from "react";
import EnterpriseFeatures from "../security/components/EnterpriseFeatures";
import AuditTrailTable from "../security/components/AuditTrailTable";
import type { EnterpriseFeature, AuditTrail } from "../security/types";

export default function AdminPage() {
  const [features, setFeatures] = useState<EnterpriseFeature[]>([]);
  const [audit, setAudit] = useState<AuditTrail[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Fetch enterprise features and audit trail for admin
    setLoading(true);
    fetch("/security/api/enterprise-features")
      .then(r => r.json())
      .then(d => setFeatures(d.features || []));
    fetch("/security/api/audit-trail?user=admin")
      .then(r => r.json())
      .then(d => setAudit(d.audit || []))
      .finally(() => setLoading(false));
  }, []);

  function handleToggleFeature(id: string) {
    setFeatures(f => f.map(feat => feat.id === id ? { ...feat, enabled: !feat.enabled } : feat));
    // TODO: Persist change to backend
  }

  return (
    <div className="min-h-screen w-full flex flex-col gap-8 p-6 sm:p-10 bg-neutral-50 dark:bg-neutral-950">
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">Admin Security & Compliance</h1>
      {/* Platform Controls Section */}
      <div className="bg-white/10 dark:bg-gray-900/80 rounded-2xl shadow-2xl p-8 border border-blue-800 flex flex-col gap-6 max-w-3xl mb-8">
        <div className="text-lg text-blue-200 font-semibold">Platform Controls</div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button className="bg-gradient-to-r from-blue-700 to-blue-500 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:scale-105 transition-transform">System Status</button>
          <button className="bg-gradient-to-r from-blue-700 to-blue-500 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:scale-105 transition-transform">User Management</button>
          <button className="bg-gradient-to-r from-blue-700 to-blue-500 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:scale-105 transition-transform">Audit Logs</button>
          <button className="bg-gradient-to-r from-blue-700 to-blue-500 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:scale-105 transition-transform">Service Upgrades</button>
        </div>
        <div className="mt-8 text-blue-300 text-sm">For advanced platform management, security, and monitoring. All actions are logged and require quantum-safe authentication.</div>
      </div>
      {/* Enterprise Features & Audit Trail Section */}
      <EnterpriseFeatures features={features} onToggle={handleToggleFeature} />
      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-2">Audit Trail</h2>
        {loading ? <div>Loading...</div> : <AuditTrailTable trails={audit} />}
      </div>
    </div>
  );
}
