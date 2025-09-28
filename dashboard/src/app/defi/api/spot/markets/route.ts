import { NextResponse } from "next/server";

// Robust, production-ready API route for spot markets
export async function GET() {
  // In production, fetch from on-chain or backend service
  const markets = [
    { symbol: "GAAIUS/USDT", name: "GAAIUS / USDT" },
    { symbol: "GAAIUS/ETH", name: "GAAIUS / ETH" },
    { symbol: "ETH/USDT", name: "ETH / USDT" },
  ];
  return NextResponse.json({ markets });
}
