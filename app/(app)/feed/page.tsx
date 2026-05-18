import { createSupabaseServerClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { SwipeStack } from "./SwipeStack";

export default async function FeedPage() {
  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();

  const alreadySwiped = user
    ? await prisma.swipe.findMany({ where: { userId: user!.id }, select: { positionId: true } })
    : [];
  const excludeIds = alreadySwiped.map((s: { positionId: string }) => s.positionId);

  const positions = await prisma.position.findMany({
    where: excludeIds.length ? { id: { notIn: excludeIds } } : undefined,
    include: { startup: { select: { name: true, description: true, stage: true, location: true } } },
    orderBy: { createdAt: "desc" },
    take: 20,
  });

  const quota = user
    ? await prisma.quota.findUnique({ where: { userId: user.id } })
    : null;

  if (!positions.length) {
    return (
      <div style={{
        minHeight: "100svh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        padding: "40px 24px", textAlign: "center",
      }}>
        <div style={{ fontSize: 64, marginBottom: 20 }}>🚀</div>
        <h2 className="font-display" style={{
          fontSize: 28, fontWeight: 700, color: "var(--color-ink)",
          letterSpacing: "-0.02em", marginBottom: 12,
        }}>
          Has revisado todo
        </h2>
        <p style={{ fontSize: 15, color: "var(--color-ink-muted)", lineHeight: 1.65, maxWidth: 320 }}>
          No hay más posiciones por ahora. Vuelve pronto — se agregan nuevas startups cada semana.
        </p>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100svh", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <div style={{
        padding: "20px 24px 16px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: "1px solid var(--color-surface)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <RocketIcon />
          <span className="font-display" style={{ fontSize: 18, fontWeight: 700, color: "var(--color-ink)", letterSpacing: "-0.02em" }}>
            launchpad
          </span>
        </div>
        {quota && (
          <span style={{
            fontSize: 12, fontWeight: 600,
            color: quota.applicationsUsed >= quota.monthlyLimit ? "var(--color-error)" : "var(--color-ink-muted)",
            background: "var(--color-surface)",
            padding: "4px 10px", borderRadius: 100,
          }}>
            {quota.monthlyLimit - quota.applicationsUsed} apps restantes
          </span>
        )}
      </div>

      {/* Swipe area */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px 0 0" }}>
        <SwipeStack initialPositions={JSON.parse(JSON.stringify(positions))} />
      </div>
    </div>
  );
}

function RocketIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C46A3F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/>
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
    </svg>
  );
}
