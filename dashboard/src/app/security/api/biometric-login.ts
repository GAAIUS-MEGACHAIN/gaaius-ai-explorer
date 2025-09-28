import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { userId, biometricType } = await req.json();
  return NextResponse.json({
    userId,
    biometricType,
    sessionId: "session-abc",
    issuedAt: new Date().toISOString(),
    valid: true,
  });
}
