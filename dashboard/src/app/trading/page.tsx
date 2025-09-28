
"use client";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function TradingPage() {
  const chartData = {
    labels: [
      '2025-08-20',
      '2025-08-21',
      '2025-08-22',
      '2025-08-23',
      '2025-08-24',
      '2025-08-25',
      '2025-08-26',
      '2025-08-27',
    ],
    datasets: [
      {
        label: 'GAAIUS/USD',
        data: [1.12, 1.15, 1.09, 1.18, 1.14, 1.22, 1.19, 1.25],
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        tension: 0.4,
        fill: true,
      },
    ],
  };
  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
      },
    },
    scales: {
      x: {
        display: true,
        title: {
          display: true,
          text: 'Date',
        },
      },
      y: {
        display: true,
        title: {
          display: true,
          text: 'Price (USD)',
        },
      },
    },
  };
  return (
    <main className="p-6">
      <div className="bg-[#0b0f14] border border-[#1a2230] rounded-2xl shadow-md p-4">
        <div className="flex items-start justify-between gap-6">
          <div className="flex-1">
            <div className="text-sm text-gray-400">Spot Market</div>
            <div className="text-2xl text-white font-bold">GAAIUS / USD</div>
            <div className="mt-4 h-72 bg-[#07121a] rounded-lg p-4">
              <Line data={chartData} options={chartOptions} height={250} />
            </div>
          </div>
          <div className="w-96">
            <div className="text-sm text-gray-400">Order Book</div>
            <div className="mt-3 space-y-2">
              <div className="flex justify-between text-sm text-red-400">0.0321 · 120</div>
              <div className="flex justify-between text-sm text-green-400">0.0318 · 80</div>
            </div>
            <div className="mt-6">
              <div className="text-sm text-gray-400">New Order</div>
              <div className="mt-3 flex flex-col gap-2">
                <input className="bg-[#0a0f13] px-3 py-2 rounded-lg text-sm text-white" placeholder="Price" />
                <input className="bg-[#0a0f13] px-3 py-2 rounded-lg text-sm text-white" placeholder="Amount" />
                <div className="flex gap-2">
                  <button className="px-3 py-2 rounded-lg bg-blue-600">Buy</button>
                  <button className="px-3 py-2 rounded-lg bg-red-600">Sell</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
