"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-extrabold text-cyan-400">
          GAAIUS
        </Link>
        <div className="hidden md:flex gap-6 text-gray-200 text-sm items-center">
          {/* 1. Exchange & DeFi */}
          <div className="relative group">
            <span className="cursor-pointer font-bold">Exchange & DeFi</span>
            <div className="absolute left-0 mt-2 w-56 bg-black border border-gray-800 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-50">
              <Link href="/trading" className="block px-4 py-2 hover:bg-gray-900">Trading</Link>
              <Link href="/defi" className="block px-4 py-2 hover:bg-gray-900">DeFi</Link>
              <Link href="/swap" className="block px-4 py-2 hover:bg-gray-900">Swap/Bridge</Link>
              <Link href="/spot" className="block px-4 py-2 hover:bg-gray-900">Spot</Link>
              <Link href="/futures" className="block px-4 py-2 hover:bg-gray-900">Futures</Link>
              <Link href="/options" className="block px-4 py-2 hover:bg-gray-900">Options</Link>
              <Link href="/margin" className="block px-4 py-2 hover:bg-gray-900">Margin</Link>
              <Link href="/yield" className="block px-4 py-2 hover:bg-gray-900">Yield Farming</Link>
              <Link href="/fiat" className="block px-4 py-2 hover:bg-gray-900">Fiat On/Off-Ramp</Link>
            </div>
          </div>
          {/* 2. AI & Compute */}
          <div className="relative group">
            <span className="cursor-pointer font-bold">AI & Compute</span>
            <div className="absolute left-0 mt-2 w-56 bg-black border border-gray-800 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-50">
              <Link href="/aiservices" className="block px-4 py-2 hover:bg-gray-900">AI Services</Link>
              <Link href="/ai_models" className="block px-4 py-2 hover:bg-gray-900">Model Registry</Link>
              <Link href="/gpu" className="block px-4 py-2 hover:bg-gray-900">GPU</Link>
              <Link href="/compute" className="block px-4 py-2 hover:bg-gray-900">Compute</Link>
              <Link href="/jobs" className="block px-4 py-2 hover:bg-gray-900">Jobs</Link>
            </div>
          </div>
          {/* 3. User & Wallet */}
          <div className="relative group">
            <span className="cursor-pointer font-bold">User & Wallet</span>
            <div className="absolute left-0 mt-2 w-56 bg-black border border-gray-800 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-50">
              <Link href="/wallet" className="block px-4 py-2 hover:bg-gray-900">Wallet</Link>
              <Link href="/tokencreator" className="block px-4 py-2 hover:bg-gray-900">Token Creator</Link>
              <Link href="/website" className="block px-4 py-2 hover:bg-gray-900">Website</Link>
              <Link href="/billing" className="block px-4 py-2 hover:bg-gray-900">Billing</Link>
              <Link href="/storage" className="block px-4 py-2 hover:bg-gray-900">Storage</Link>
              <Link href="/reputation" className="block px-4 py-2 hover:bg-gray-900">Reputation</Link>
            </div>
          </div>
          {/* 4. Governance & Staking */}
          <div className="relative group">
            <span className="cursor-pointer font-bold">Governance & Staking</span>
            <div className="absolute left-0 mt-2 w-56 bg-black border border-gray-800 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-50">
              <Link href="/governance" className="block px-4 py-2 hover:bg-gray-900">Governance</Link>
              <Link href="/staking" className="block px-4 py-2 hover:bg-gray-900">Staking</Link>
              <Link href="/voting" className="block px-4 py-2 hover:bg-gray-900">Voting</Link>
              <Link href="/proposals" className="block px-4 py-2 hover:bg-gray-900">Proposals</Link>
            </div>
          </div>
          {/* 5. System & Network */}
          <div className="relative group">
            <span className="cursor-pointer font-bold">System & Network</span>
            <div className="absolute left-0 mt-2 w-56 bg-black border border-gray-800 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-50">
              <Link href="/nodes" className="block px-4 py-2 hover:bg-gray-900">Nodes</Link>
              <Link href="/consensus" className="block px-4 py-2 hover:bg-gray-900">Consensus</Link>
              <Link href="/monitoring" className="block px-4 py-2 hover:bg-gray-900">Monitoring</Link>
              <Link href="/admin" className="block px-4 py-2 hover:bg-gray-900">Admin</Link>
            </div>
          </div>
          {/* 6. Security & Compliance */}
          <div className="relative group">
            <span className="cursor-pointer font-bold">Security & Compliance</span>
            <div className="absolute left-0 mt-2 w-56 bg-black border border-gray-800 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-50">
              <Link href="/security" className="block px-4 py-2 hover:bg-gray-900">Security</Link>
              <Link href="/compliance" className="block px-4 py-2 hover:bg-gray-900">Compliance</Link>
              <Link href="/audit" className="block px-4 py-2 hover:bg-gray-900">Audit</Link>
              <Link href="/keymanagement" className="block px-4 py-2 hover:bg-gray-900">Key Management</Link>
            </div>
          </div>
          {/* 7. Marketplace & Explorer */}
          <div className="relative group">
            <span className="cursor-pointer font-bold">Marketplace & Explorer</span>
            <div className="absolute left-0 mt-2 w-56 bg-black border border-gray-800 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-50">
              <Link href="/marketplace" className="block px-4 py-2 hover:bg-gray-900">Marketplace</Link>
              <Link href="/explorer" className="block px-4 py-2 hover:bg-gray-900">Explorer</Link>
              <Link href="/datasets" className="block px-4 py-2 hover:bg-gray-900">Datasets</Link>
            </div>
          </div>
        </div>
        <div className="flex gap-4">
          <Button variant="outline" size="sm">Login</Button>
          <Button size="sm">Sign Up</Button>
          <Menu
            className="md:hidden cursor-pointer"
            onClick={() => setOpen(!open)}
          />
        </div>
      </div>
      {open && (
        <div className="md:hidden bg-black border-t border-gray-800 p-6 flex flex-col gap-4 text-sm">
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/trading">Trading</Link>
          <Link href="/mining">Mining</Link>
          <Link href="/gpu">GPU</Link>
          <Link href="/aiservices">AI Services</Link>
          <Link href="/ai_models">Model Registry</Link>
          <Link href="/tokencreator">Token Creator</Link>
          <Link href="/wallet">Wallet</Link>
          <Link href="/staking">Staking</Link>
          <Link href="/governance">Governance</Link>
          <Link href="/explorer">Explorer</Link>
          <Link href="/defi">DeFi</Link>
          <Link href="/compute">Compute</Link>
          <Link href="/marketplace">Marketplace</Link>
          <Link href="/nodes">Nodes</Link>
          <Link href="/jobs">Jobs</Link>
          <Link href="/consensus">Consensus</Link>
          <Link href="/monitoring">Monitoring</Link>
          <Link href="/admin">Admin</Link>
          <Link href="/security">Security</Link>
          <Link href="/compliance">Compliance</Link>
          <Link href="/reputation">Reputation</Link>
          <Link href="/website">Website</Link>
          <Link href="/billing">Billing</Link>
          <Link href="/storage">Storage</Link>
        </div>
      )}
    </nav>
  );
}
