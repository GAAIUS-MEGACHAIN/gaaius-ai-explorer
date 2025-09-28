import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Card from "../components/Card";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-950">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          <Card title="Wallet Balance">$12,450,000</Card>
          <Card title="Active Nodes">128</Card>
          <Card title="Jobs Processed">3,421</Card>
          <Card title="Staked Tokens">4,200,000 AISEV</Card>
          <Card title="System Health">Healthy</Card>
          <Card title="Recent Activity">
            <ul className="text-sm text-gray-700 dark:text-gray-200">
              <li>Node #127 joined the network</li>
              <li>Job #3419 completed by Node #98</li>
              <li>Governance proposal #12 passed</li>
              <li>Node #45 went offline</li>
              <li>Staking rewards distributed</li>
            </ul>
          </Card>
        </main>
      </div>
    </div>
  );
}
