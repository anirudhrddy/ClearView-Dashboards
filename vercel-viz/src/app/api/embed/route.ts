import { NextRequest, NextResponse } from "next/server";
import { signEmbed, EmbedTokenPayload } from "@/lib/rls/jwt";

export async function POST(req: NextRequest) {
  const { dashboardId, rowFilter, metrics } = (await req.json()) as EmbedTokenPayload;

  if (!dashboardId) {
    return NextResponse.json({ error: "dashboardId is required" }, { status: 400 });
  }

  const token = await signEmbed({ dashboardId, rowFilter, metrics });

  return NextResponse.json({ token });
}
