import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const Schema = z.object({ positionId: z.string().uuid() });

export async function POST(req: NextRequest) {
  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const parsed = Schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "positionId inválido" }, { status: 400 });
  const { positionId } = parsed.data;

  await prisma.swipe.upsert({
    where: { userId_positionId: { userId: user.id, positionId } },
    create: { userId: user.id, positionId, direction: "skip" },
    update: { direction: "skip" },
  });

  return NextResponse.json({ ok: true });
}
