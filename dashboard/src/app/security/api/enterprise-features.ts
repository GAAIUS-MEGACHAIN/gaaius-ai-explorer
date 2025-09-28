import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  // Simulate enterprise features
  return NextResponse.json({
    features: [
      { id: "subnet", type: "subnet", enabled: true, config: {} },
      { id: "identity", type: "identity", enabled: false, config: {} },
      { id: "billing", type: "billing", enabled: true, config: {} },
      { id: "compliance", type: "compliance", enabled: false, config: {} },
    ]
  });
}

export async function POST(req: NextRequest) {
  // Simulate toggling feature
  const { id, enable } = await req.json();
  return NextResponse.json({ id, enabled: enable });
}
