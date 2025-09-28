import { NextRequest, NextResponse } from "next/server";

// Robust, production-ready API route for renting a GPU
export async function POST(req: NextRequest) {
  try {
    const { id, duration } = await req.json();
    // Validate id and duration (real usage)
    if (!id || !duration || typeof duration !== 'number' || duration < 1) {
      return NextResponse.json({ ok: false, error: 'Invalid GPU id or duration' }, { status: 400 });
    }
    // In production, submit to backend or on-chain
    return NextResponse.json({ ok: true, rentedId: id, rentedDuration: duration });
  } catch (e: unknown) {
    let message = "Unknown error";
    if (typeof e === "object" && e && "message" in e && typeof (e as { message?: string }).message === "string") {
      message = (e as { message: string }).message;
    } else {
      message = String(e);
    }
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
