"use client";

export default function CompliancePage() {
  return (
    <main className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-cyan-400">Compliance & Audit</h1>
      <div className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-white mb-2">Compliance Status</h2>
        <ul className="text-gray-300 mb-4">
          <li>GDPR: <span className="text-green-400">Compliant</span></li>
          <li>HIPAA: <span className="text-green-400">Compliant</span></li>
          <li>ISO 27001: <span className="text-yellow-400">In Progress</span></li>
        </ul>
        <h2 className="text-xl font-semibold text-white mb-2">Recent Audits</h2>
        <ul className="text-gray-300">
          <li>2025-08-01: Passed</li>
          <li>2025-07-01: Passed</li>
        </ul>
      </div>
    </main>
  );
}
