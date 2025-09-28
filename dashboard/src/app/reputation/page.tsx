"use client";

export default function ReputationPage() {
  return (
    <main className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-cyan-400">Reputation & Trust</h1>
      <div className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-6">
        <h2 className="text-xl font-semibold text-white mb-2">Your Reputation</h2>
        <div className="text-2xl text-green-400 mb-4">4.8 / 5.0</div>
        <h2 className="text-xl font-semibold text-white mb-2">Recent Feedback</h2>
        <ul className="text-gray-300">
            <li>+ &quot;Fast GPU delivery!&quot;</li>
            <li>+ &quot;Great AI model support.&quot;</li>
            <li>- &quot;Job took longer than expected.&quot;</li>
        </ul>
      </div>
    </main>
  );
}
