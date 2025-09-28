"use client";
import { useState } from "react";
// import SpotTrading from "./spot/SpotTrading";
// import FuturesTrading from "./futures/FuturesTrading";
// import OptionsTrading from "./options/OptionsTrading";
// import MarginTrading from "./margin/MarginTrading";
// import SwapBridge from "./swap/SwapBridge";
// import StakingLending from "./staking/StakingLending";
// import YieldFarming from "./yield/YieldFarming";
// import FiatOnOffRamp from "./fiat/FiatOnOffRamp";
// Duplicate imports commented out for robust, additive-only error resolution:
// import SpotTrading from "./spot/SpotTrading";
// import FuturesTrading from "./futures/FuturesTrading";
// import OptionsTrading from "./options/OptionsTrading";
// import MarginTrading from "./margin/MarginTrading";
// import SwapBridge from "./swap/SwapBridge";
// import StakingLending from "./staking/StakingLending";
// import YieldFarming from "./yield/YieldFarming";
// import FiatOnOffRamp from "./fiat/FiatOnOffRamp";
import SpotTrading from "./spot/SpotTrading";
import FuturesTrading from "./futures/FuturesTrading";
import OptionsTrading from "./options/OptionsTrading";
import MarginTrading from "./margin/MarginTrading";
import SwapBridge from "./swap/SwapBridge";
import StakingLending from "./staking/StakingLending";
import YieldFarming from "./yield/YieldFarming";
import FiatOnOffRamp from "./fiat/FiatOnOffRamp";

const TABS = [
  { key: "spot", label: "Spot" },
  { key: "futures", label: "Futures" },
  { key: "options", label: "Options" },
  { key: "margin", label: "Margin" },
  { key: "swap", label: "Swap/Bridge" },
  { key: "staking", label: "Staking/Lending" },
  { key: "yield", label: "Yield Farming" },
  { key: "fiat", label: "Fiat On/Off-Ramp" },
];

export default function DeFiPage() {
  const [tab, setTab] = useState("spot");
  return (
    <div className="min-h-screen w-full flex flex-col gap-8 p-6 sm:p-10 bg-neutral-50 dark:bg-neutral-950">
      <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-4">DeFi & Trading</h1>
      <div className="flex gap-2 mb-6">
        {TABS.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`py-2 px-4 rounded-lg font-semibold ${tab === t.key ? "bg-blue-600 text-white" : "bg-neutral-200 dark:bg-neutral-800 text-neutral-900 dark:text-white"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div>
        {tab === "spot" && <SpotTrading />}
        {tab === "futures" && <FuturesTrading />}
        {tab === "options" && <OptionsTrading />}
        {tab === "margin" && <MarginTrading />}
        {tab === "swap" && <SwapBridge />}
        {tab === "staking" && <StakingLending />}
        {tab === "yield" && <YieldFarming />}
        {tab === "fiat" && <FiatOnOffRamp />}
      </div>
    </div>
  );
}
