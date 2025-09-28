import { NextRequest } from "next/server";
import { proxyToBackend } from "../backendProxy";

// Proxy send transaction to backend
export async function POST(req: NextRequest) {
  return proxyToBackend(req, "/wallet/send", "POST");
}
