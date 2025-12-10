import { NextResponse } from "next/server";
import { getAnomalies, ensureAnomalySimulation } from "@/server/anomalyStore";

export function GET() {
  ensureAnomalySimulation();
  const items = getAnomalies();
  return NextResponse.json({ items });
}
