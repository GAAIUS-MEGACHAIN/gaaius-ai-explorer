"use client";
import { useEffect, useState } from "react";
import AuditTrailTable from "./AuditTrailTable";
import type { AuditTrail } from "../types";

export default function SettingsSecurityPanel({ user }: { user: string }) {
  const [trails, setTrails] = useState<AuditTrail[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    fetch(`/security/api/audit-trail?user=${user}`)
      .then(r => r.json())
      .then(d => setTrails(d.audit || []))
      .finally(() => setLoading(false));
  }, [user]);

  return (
    <div className="mt-8">
      <h2 className="text-xl font-semibold mb-2">Security & Compliance</h2>
      {loading ? <div>Loading...</div> : <AuditTrailTable trails={trails} />}
    </div>
  );
}
