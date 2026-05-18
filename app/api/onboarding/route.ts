import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { computeAttitudeScore } from "@/lib/scoring";
import { z } from "zod";

const OnboardingSchema = z.object({
  skills: z.array(z.string()).min(1, "Selecciona al menos un skill"),
  experienceYears: z.number().int().min(0).max(20),
  onboardingAnswers: z.object({
    initiative: z.number().int().min(1).max(5),
    clarity: z.number().int().min(1).max(5),
    commitment: z.number().int().min(1).max(5),
  }),
});

export async function POST(request: NextRequest) {
  const cookieStore = cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (toSet) => toSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options)),
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const parsed = OnboardingSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
      { status: 422 }
    );
  }

  const { skills, experienceYears, onboardingAnswers } = parsed.data;
  const attitudeScore = computeAttitudeScore({
    experienceYears,
    initiative: onboardingAnswers.initiative,
    clarity: onboardingAnswers.clarity,
  });

  // Upsert profile + create quota & subscription atomically
  await prisma.$transaction([
    prisma.profile.upsert({
      where: { userId: user.id },
      create: {
        userId: user.id,
        skills,
        experienceYears,
        onboardingAnswers,
        attitudeScore,
      },
      update: { skills, experienceYears, onboardingAnswers, attitudeScore },
    }),
    prisma.subscription.upsert({
      where: { userId: user.id },
      create: { userId: user.id, type: "normal" },
      update: {},
    }),
    prisma.quota.upsert({
      where: { userId: user.id },
      create: { userId: user.id, applicationsUsed: 0, monthlyLimit: 10 },
      update: {},
    }),
  ]);

  return NextResponse.json({ attitudeScore }, { status: 200 });
}
