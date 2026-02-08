import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    totalValuePounds: 2190000,
    netYieldPercent: 6.8,
    occupancyPercent: 94.6,
    monthlyCashflowPounds: 6840,
    riskLevel: "medium",
    updatedAt: new Date().toISOString()
  });
}
