"use client";
import { useMemo } from "react";

function useMemoDemo() {
  return useMemo(() => {
    let sum = 0;
    for (let i = 0; i < 10000; i++) sum += Math.sqrt(i);
    return sum;
  }, []);
}

function FeatureIcons() {
  return (
    <div className="flex gap-4 items-center justify-center my-4">
      <div className="flex flex-col items-center"><span className="text-blue-400">⚡</span><span className="text-xs mt-1">Activity</span></div>
      <div className="flex flex-col items-center"><span className="text-green-400">🚀</span><span className="text-xs mt-1">Send</span></div>
      <div className="flex flex-col items-center"><span className="text-yellow-400">⬇️</span><span className="text-xs mt-1">Download</span></div>
      <div className="flex flex-col items-center"><span className="text-orange-400">₿</span><span className="text-xs mt-1">Bitcoin</span></div>
    </div>
  );
}

export default function DashboardPage() {
  const expensiveValue = useMemoDemo();
  return (
    <main className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      <FeatureIcons />
      <div className="text-xs text-gray-500 mb-4">Expensive value (useMemo demo): {expensiveValue.toFixed(2)}</div>
      <div className="col-span-2 flex flex-col gap-6">
        <div className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-gray-400 text-sm">Wallet</div>
              <div className="text-4xl font-extrabold text-white">1,254.05 <span className="text-lg font-medium text-gray-400">AISEV</span></div>
              <div className="mt-3 flex gap-3">
                <button className="px-4 py-2 rounded-xl bg-blue-600 text-white">Send</button>
                <button className="px-4 py-2 rounded-xl bg-[#111827] text-white">Receive</button>
              </div>
            </div>
            <div className="w-48">
              <div className="text-xs text-gray-400">Transaction history</div>
              <ul className="mt-3 space-y-2">
                <li className="flex justify-between items-center text-gray-300"><div className="flex items-center gap-2"><div className="w-6 h-6 rounded-full flex items-center justify-center bg-green-700"></div><div className="text-sm">Received</div><div className="text-xs text-gray-500 ml-2">3m ago</div></div><div className="text-sm">0.01589</div></li>
                <li className="flex justify-between items-center text-gray-300"><div className="flex items-center gap-2"><div className="w-6 h-6 rounded-full flex items-center justify-center bg-red-700"></div><div className="text-sm">Sent</div><div className="text-xs text-gray-500 ml-2">10m ago</div></div><div className="text-sm">0.20002</div></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-4">
            <div>
              <div className="text-sm text-gray-400">Trading</div>
              <div className="flex justify-between text-xs text-gray-400 mt-2">
                <div>04:00</div>
                <div>12:00</div>
                <div>20:00</div>
              </div>
            </div>
          </div>
          <div className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-4">
            <div className="text-sm text-gray-400">Markets</div>
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#0b1220] flex items-center justify-center">B</div>
                  <div>
                    <div className="text-sm text-white">BTC</div>
                    <div className="text-xs text-gray-500">0.045V</div>
                  </div>
                </div>
                <div className="text-sm text-white">0.0378 <span className="text-green-400 text-xs">+3.2%</span></div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#0b1220] flex items-center justify-center">E</div>
                  <div>
                    <div className="text-sm text-white">ETH</div>
                    <div className="text-xs text-gray-500">0.028V</div>
                  </div>
                </div>
                <div className="text-sm text-white">0.0211 <span className="text-red-400 text-xs">-1.1%</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
