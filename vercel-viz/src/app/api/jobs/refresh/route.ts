import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  console.log("Refreshing data...");
  // Add logic for refreshing data here
  return NextResponse.json({ success: true });
}
