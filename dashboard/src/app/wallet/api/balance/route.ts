import { NextRequest } from "next/server";
import { proxyToBackend } from "../backendProxy";

// Proxy wallet balance to backend
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const address = searchParams.get("address");
  if (!address) return Response.json({ error: "Missing address" }, { status: 400 });
  return proxyToBackend(req, `/wallet/balance/${address}`);
}
