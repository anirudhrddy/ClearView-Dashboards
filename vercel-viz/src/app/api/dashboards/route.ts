import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/server/db";
import { getServerSession } from "next-auth";

export async function GET() {
  const session = await getServerSession();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const dashboards = await prisma.dashboard.findMany({
    where: { owner: { email: session.user.email } },
  });

  return NextResponse.json(dashboards);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { name, description } = await req.json();

  const dashboard = await prisma.dashboard.create({
    data: {
      name,
      description,
      owner: { connect: { email: session.user.email } },
    },
  });

  return NextResponse.json(dashboard, { status: 201 });
}
