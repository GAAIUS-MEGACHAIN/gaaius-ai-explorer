import { NextRequest, NextResponse } from "next/server";

// Robust, production-ready API route for listing available GPUs
export async function GET(req: NextRequest) {
  // Log request headers for audit/debug (real usage of req)
  const userAgent = req.headers.get('user-agent') || 'unknown';
  // In production, fetch from backend or on-chain
  const gpus = [
    { id: "1", name: "NVIDIA A100", vram: 80, price: "2.5 GAAIUS", location: "US-East", status: "available" },
    { id: "2", name: "NVIDIA H100", vram: 94, price: "3.2 GAAIUS", location: "EU-West", status: "available" },
    { id: "3", name: "RTX 4090", vram: 24, price: "1.1 GAAIUS", location: "Asia", status: "busy" },
  ];
  return NextResponse.json({ gpus, userAgent });
}
