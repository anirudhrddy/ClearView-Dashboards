import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/server/db";
import { getServerSession } from "next-auth";
import { UserRole } from "../../../../../../generated/prisma/client";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession();
  if (!session?.user?.email) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const dashboard = await prisma.dashboard.findUnique({
    where: { id: params.id },
    include: { owner: true },
  });

  if (!dashboard) {
    return NextResponse.json({ error: "Dashboard not found" }, { status: 404 });
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (dashboard.owner.id !== user?.id && user?.role !== UserRole.ADMIN) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  return NextResponse.json(dashboard);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  // ... similar logic for checking ownership/admin role
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  // ... similar logic for checking ownership/admin role
}
