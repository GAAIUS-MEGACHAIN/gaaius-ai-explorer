import React from "react";
import Link from "next/link";



const sidebarSections = [
  {
    title: "Exchange & DeFi",
    links: [
      { name: "Trading", path: "/trading" },
      { name: "DeFi", path: "/defi" },
      { name: "Swap/Bridge", path: "/swap" },
      { name: "Spot", path: "/spot" },
      { name: "Futures", path: "/futures" },
      { name: "Options", path: "/options" },
      { name: "Margin", path: "/margin" },
      { name: "Yield Farming", path: "/yield" },
      { name: "Fiat On/Off-Ramp", path: "/fiat" },
    ],
  },
  {
    title: "AI & Compute",
    links: [
      { name: "AI Services", path: "/aiservices" },
      { name: "Model Registry", path: "/ai_models" },
      { name: "GPU", path: "/gpu" },
      { name: "Compute", path: "/compute" },
      { name: "Jobs", path: "/jobs" },
    ],
  },
  {
    title: "User & Wallet",
    links: [
      { name: "Wallet", path: "/wallet" },
      { name: "Token Creator", path: "/tokencreator" },
      { name: "Website", path: "/website" },
      { name: "Billing", path: "/billing" },
      { name: "Storage", path: "/storage" },
      { name: "Reputation", path: "/reputation" },
    ],
  },
  {
    title: "Governance & Staking",
    links: [
      { name: "Governance", path: "/governance" },
      { name: "Staking", path: "/staking" },
      { name: "Voting", path: "/voting" },
      { name: "Proposals", path: "/proposals" },
    ],
  },
  {
    title: "System & Network",
    links: [
      { name: "Nodes", path: "/nodes" },
      { name: "Consensus", path: "/consensus" },
      { name: "Monitoring", path: "/monitoring" },
      { name: "Admin", path: "/admin" },
    ],
  },
  {
    title: "Security & Compliance",
    links: [
      { name: "Security", path: "/security" },
      { name: "Compliance", path: "/compliance" },
      { name: "Audit", path: "/audit" },
      { name: "Key Management", path: "/keymanagement" },
    ],
  },
  {
    title: "Marketplace & Explorer",
    links: [
      { name: "Marketplace", path: "/marketplace" },
      { name: "Explorer", path: "/explorer" },
      { name: "Datasets", path: "/datasets" },
    ],
  },
];

export default function Sidebar() {
  return (
    <aside className="h-screen w-64 bg-gradient-to-b from-black via-gray-900 to-gray-950 text-white flex flex-col shadow-xl sticky top-0 z-40">
      <div className="px-6 py-8 text-3xl font-extrabold tracking-tight text-cyan-400">
        GAAIUS
      </div>
      <nav className="flex-1 flex flex-col gap-4 px-4 overflow-y-auto">
        {sidebarSections.map((section) => (
          <div key={section.title} className="mb-2">
            <div className="text-xs uppercase tracking-widest text-cyan-300 font-bold mb-1 pl-2">{section.title}</div>
            <div className="flex flex-col gap-1">
              {section.links.map((link) => (
                <Link
                  key={link.path + section.title}
                  href={link.path}
                  className="block py-2 px-4 rounded-lg hover:bg-cyan-900/30 transition-colors font-semibold"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </nav>
      <div className="px-6 py-4 mt-auto text-xs text-gray-400">
        &copy; {new Date().getFullYear()} GAAIUS MEGACHAIN
      </div>
    </aside>
  );
}
