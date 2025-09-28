
"use client";
import { Chart, LineElement, BarElement, PointElement, ArcElement, CategoryScale, LinearScale, Title, Tooltip, Legend, ChartData } from 'chart.js';
// import { useEffect, useState } from "react"; // (commented out unused imports to resolve ESLint warning)
import dynamic from "next/dynamic";

// Register Chart.js components
Chart.register(LineElement, BarElement, PointElement, ArcElement, CategoryScale, LinearScale, Title, Tooltip, Legend);

const Line = dynamic(() => import("react-chartjs-2").then(mod => mod.Line), { ssr: false });
const Bar = dynamic(() => import("react-chartjs-2").then(mod => mod.Bar), { ssr: false });
const Pie = dynamic(() => import("react-chartjs-2").then(mod => mod.Pie), { ssr: false });

export default function DashboardCharts({ lineChartData, barChartData, pieChartData }: {
  lineChartData: ChartData<'line', number[], string>;
  barChartData: ChartData<'bar', number[], string>;
  pieChartData: ChartData<'pie', number[], string>;
}) {
  return (
    <>
      <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-md p-6 border border-neutral-200 dark:border-neutral-800 col-span-2 flex flex-col">
        <div className="text-lg font-semibold mb-4 text-neutral-700 dark:text-neutral-200">Jobs Processed (Last 7 Days)</div>
        <div className="h-64">
          <Line 
            // data={lineChartData} 
            data={lineChartData}
            // options={{
            options={{
              responsive: true,
              plugins: { legend: { display: false } },
              scales: { x: { grid: { color: "#e5e7eb" } }, y: { grid: { color: "#e5e7eb" } } }
            }} 
          />
        </div>
      </div>
      <div className="flex flex-col gap-6">
        <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-md p-6 border border-neutral-200 dark:border-neutral-800">
          <div className="text-lg font-semibold mb-4 text-neutral-700 dark:text-neutral-200">Token Distribution</div>
          <div className="h-48">
            <Pie 
              // data={pieChartData} 
              data={pieChartData}
              // options={{
              options={{
                responsive: true,
                plugins: { legend: { position: "bottom", labels: { color: "#374151" } } }
              }} 
            />
          </div>
        </div>
        <div className="bg-white dark:bg-neutral-900 rounded-xl shadow-md p-6 border border-neutral-200 dark:border-neutral-800">
          <div className="text-lg font-semibold mb-4 text-neutral-700 dark:text-neutral-200">TVL by Quarter</div>
          <div className="h-32">
            <Bar 
              // data={barChartData} 
              data={barChartData}
              // options={{
              options={{
                responsive: true,
                plugins: { legend: { display: false } },
                scales: { x: { grid: { color: "#e5e7eb" } }, y: { grid: { color: "#e5e7eb" } } }
              }} 
            />
          </div>
        </div>
      </div>
    </>
  );
}
