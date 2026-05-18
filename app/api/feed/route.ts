import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const limit = Math.min(Number(searchParams.get("limit") ?? 10), 20);
  const offset = Number(searchParams.get("offset") ?? 0);

  const alreadySwiped = await prisma.swipe.findMany({
    where: { userId: user.id },
    select: { positionId: true },
  });
  const excludeIds = alreadySwiped.map((s: { positionId: string }) => s.positionId);

  const [positions, total] = await Promise.all([
    prisma.position.findMany({
      where: excludeIds.length ? { id: { notIn: excludeIds } } : undefined,
      include: { startup: { select: { name: true, description: true, stage: true, location: true } } },
      orderBy: { createdAt: "desc" },
      take: limit,
      skip: offset,
    }),
    prisma.position.count({
      where: excludeIds.length ? { id: { notIn: excludeIds } } : undefined,
    }),
  ]);

  return NextResponse.json({ positions, total, hasMore: offset + limit < total });
}
