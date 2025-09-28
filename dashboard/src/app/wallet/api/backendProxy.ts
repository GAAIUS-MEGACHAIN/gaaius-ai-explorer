// Additive, robust proxy to forward wallet and staking API calls to backend
// Used to bridge Next.js API routes to the new backend API

import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:4000/api";

export async function proxyToBackend(req: NextRequest, backendPath: string, method: string = "GET") {
  const url = `${BACKEND_URL}${backendPath}`;
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  let body: string | undefined = undefined;
  if (method !== "GET" && req.body) {
    body = await req.text();
  }
  const res = await fetch(url, { method, headers, body });
  const data = await res.json();
  return NextResponse.json(data, { status: res.status });
}
