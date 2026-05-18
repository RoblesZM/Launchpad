import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [profile, subscription, quota, applicationCount] = await Promise.all([
    prisma.profile.findUnique({ where: { userId: user.id } }),
    prisma.subscription.findUnique({ where: { userId: user.id } }),
    prisma.quota.findUnique({ where: { userId: user.id } }),
    prisma.application.count({ where: { userId: user.id } }),
  ]);

  return NextResponse.json({ profile, subscription, quota, applicationCount, email: user.email });
}
