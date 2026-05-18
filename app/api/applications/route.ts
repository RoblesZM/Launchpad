import { NextRequest, NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { z } from "zod";

const Schema = z.object({ positionId: z.string().uuid() });

export async function GET(req: NextRequest) {
  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const applications = await prisma.application.findMany({
    where: { userId: user.id },
    include: {
      position: {
        include: { startup: { select: { name: true, stage: true, location: true } } },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ applications });
}

export async function POST(req: NextRequest) {
  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const parsed = Schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "positionId inválido" }, { status: 400 });
  const { positionId } = parsed.data;

  try {
    const result = await prisma.$transaction(async (tx: Prisma.TransactionClient) => {
      // Lazy quota reset: if period expired, reset counter
      const now = new Date();
      const quota = await tx.quota.findUnique({ where: { userId: user.id } });

      if (!quota) throw new Error("QUOTA_NOT_FOUND");

      const periodStart = new Date(quota.periodStart);
      const monthsElapsed =
        (now.getFullYear() - periodStart.getFullYear()) * 12 +
        (now.getMonth() - periodStart.getMonth());

      if (monthsElapsed >= 1) {
        await tx.quota.update({
          where: { userId: user.id },
          data: { applicationsUsed: 0, periodStart: now },
        });
        quota.applicationsUsed = 0;
      }

      if (quota.applicationsUsed >= quota.monthlyLimit) {
        throw new Error("QUOTA_EXCEEDED");
      }

      // Record swipe as "apply"
      await tx.swipe.upsert({
        where: { userId_positionId: { userId: user.id, positionId } },
        create: { userId: user.id, positionId, direction: "apply" },
        update: { direction: "apply" },
      });

      // Increment quota
      await tx.quota.update({
        where: { userId: user.id },
        data: { applicationsUsed: { increment: 1 } },
      });

      // Create application
      const application = await tx.application.create({
        data: { userId: user.id, positionId },
      });

      return { application, remaining: quota.monthlyLimit - quota.applicationsUsed - 1 };
    });

    return NextResponse.json(result, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "";
    if (message === "QUOTA_EXCEEDED") {
      return NextResponse.json({ error: "Límite mensual alcanzado. Upgrade a Premium para aplicar sin límites." }, { status: 429 });
    }
    if (message === "QUOTA_NOT_FOUND") {
      return NextResponse.json({ error: "Perfil incompleto. Completa el onboarding primero." }, { status: 403 });
    }
    console.error("[POST /api/applications]", err);
    return NextResponse.json({ error: "Error al procesar la aplicación." }, { status: 500 });
  }
}
