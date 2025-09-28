import { NextResponse } from 'next/server';

export async function GET() {
  // Simulate audit trail data
  return NextResponse.json({
    trails: [
      { id: "1", user: "alice@aisev.com", action: "login", timestamp: "2025-08-24T10:00:00Z", details: "Biometric login" },
      { id: "2", user: "bob@aisev.com", action: "sign", timestamp: "2025-08-24T10:05:00Z", details: "Quantum-safe signature" },
      { id: "3", user: "carol@aisev.com", action: "enable_subnet", timestamp: "2025-08-24T10:10:00Z", details: "Permissioned subnet enabled" },
    ]
  });
}
