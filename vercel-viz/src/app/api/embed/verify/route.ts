import { NextRequest, NextResponse } from "next/server";
import { verifyEmbed } from "@/lib/rls/jwt";
import { prisma } from "@/lib/server/db";

export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("token");

  if (!token) {
    return NextResponse.json({ error: "Token is required" }, { status: 400 });
  }

  try {
    const payload = await verifyEmbed(token);
    const dashboard = await prisma.dashboard.findUnique({
      where: { id: payload.dashboardId },
    });

    if (!dashboard) {
      return NextResponse.json({ error: "Dashboard not found" }, { status: 404 });
    }

    return NextResponse.json({ dashboard, payload });
  } catch (error) {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }
}
