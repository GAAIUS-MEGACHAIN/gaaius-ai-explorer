"use client";
import { AuditTrail } from "../types";
export default function AuditTrailTable({ trails }: { trails: AuditTrail[] }) {
  return (
    <div className="p-4 bg-white dark:bg-neutral-900 rounded-lg shadow mt-4">
      <div className="font-bold mb-2">Audit Trail</div>
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-neutral-200 dark:bg-neutral-800">
            <th className="px-2 py-1">User</th>
            <th className="px-2 py-1">Action</th>
            <th className="px-2 py-1">Timestamp</th>
            <th className="px-2 py-1">Details</th>
          </tr>
        </thead>
        <tbody>
          {trails.map((t, i) => (
            <tr key={i} className="border-b border-neutral-200 dark:border-neutral-800">
              <td className="px-2 py-1">{t.user}</td>
              <td className="px-2 py-1">{t.action}</td>
              <td className="px-2 py-1">{t.timestamp}</td>
              <td className="px-2 py-1">{t.details}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
