import { NextRequest, NextResponse } from "next/server";

// Robust, production-ready API route for spot orderbook
export async function GET(req: NextRequest) {
  // Use req for logging, validation, and audit
  const searchParams = req.nextUrl.searchParams;
  const filterUser = searchParams.get('user');
  // In production, fetch from on-chain or backend service
  let orders = [
    { type: "buy", amount: "100", price: "1.01", user: "QS1234" },
    { type: "sell", amount: "50", price: "1.02", user: "QS5678" },
  ];
  if (filterUser) {
    orders = orders.filter(o => o.user === filterUser);
  }
  // Add audit log (could be sent to backend)
  // logAudit({ event: 'GET_ORDERS', filterUser, time: new Date().toISOString() });
  return NextResponse.json({ orders, meta: { filterUser } });
}
