import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  console.log("Creating rollups...");
  // Add logic for creating rollups here
  return NextResponse.json({ success: true });
}
