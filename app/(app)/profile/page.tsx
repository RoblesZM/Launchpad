import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";
import { LogoutButton } from "./LogoutButton";

export default async function ProfilePage() {
  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const [profile, subscription, quota, applicationCount] = await Promise.all([
    prisma.profile.findUnique({ where: { userId: user.id } }),
    prisma.subscription.findUnique({ where: { userId: user.id } }),
    prisma.quota.findUnique({ where: { userId: user.id } }),
    prisma.application.count({ where: { userId: user.id } }),
  ]);

  if (!profile) redirect("/onboarding");

  const skills = profile.skills as string[];
  const isPremium = subscription?.type === "premium";
  const quotaUsed = quota?.applicationsUsed ?? 0;
  const quotaLimit = quota?.monthlyLimit ?? 10;
  const quotaPercent = Math.min((quotaUsed / quotaLimit) * 100, 100);

  return (
    <div style={{ minHeight: "100svh", padding: "0 0 24px" }}>

      {/* Header */}
      <div style={{
        padding: "24px 24px 20px",
        borderBottom: "1px solid var(--color-surface)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <h1 className="font-display" style={{ fontSize: 22, fontWeight: 700, color: "var(--color-ink)", letterSpacing: "-0.02em" }}>
          Mi Perfil
        </h1>
        <LogoutButton />
      </div>

      <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: 20 }}>

        {/* Identity card */}
        <div style={{
          background: "var(--color-surface-alt)",
          borderRadius: "var(--radius-lg)",
          border: "1px solid var(--color-surface)",
          padding: "20px",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
            {/* Avatar */}
            <div style={{
              width: 52, height: 52,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #C46A3F 0%, #8B4513 100%)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#fff", fontSize: 22, fontWeight: 700,
              flexShrink: 0,
            }}>
              {user.email?.[0]?.toUpperCase() ?? "?"}
            </div>
            <div style={{ minWidth: 0 }}>
              <p style={{ fontSize: 15, fontWeight: 600, color: "var(--color-ink)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {user.email}
              </p>
              <span style={{
                display: "inline-block", marginTop: 4,
                fontSize: 12, fontWeight: 600, letterSpacing: "0.04em",
                padding: "3px 10px", borderRadius: 100,
                background: isPremium ? "rgba(196,106,63,.15)" : "var(--color-surface)",
                color: isPremium ? "var(--color-accent)" : "var(--color-ink-muted)",
                border: isPremium ? "1px solid rgba(196,106,63,.3)" : "1px solid var(--color-surface)",
              }}>
                {isPremium ? "✦ Premium" : "Free"}
              </span>
            </div>
          </div>

          {/* Score */}
          {profile.attitudeScore !== null && (
            <div style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: "12px 16px",
              background: "var(--color-surface)", borderRadius: "var(--radius-md)",
            }}>
              <span className="font-display" style={{
                fontSize: 36, fontWeight: 700, color: "var(--color-accent)",
                letterSpacing: "-0.04em", lineHeight: 1,
              }}>
                {profile.attitudeScore}
              </span>
              <div>
                <p style={{ fontSize: 13, fontWeight: 600, color: "var(--color-ink)" }}>Score de compatibilidad</p>
                <p style={{ fontSize: 12, color: "var(--color-ink-muted)", marginTop: 2 }}>
                  {profile.experienceYears} año{profile.experienceYears !== 1 ? "s" : ""} de experiencia
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Quota */}
        <div style={{
          background: "var(--color-surface-alt)",
          borderRadius: "var(--radius-lg)",
          border: "1px solid var(--color-surface)",
          padding: "20px",
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <p style={{ fontSize: 14, fontWeight: 600, color: "var(--color-ink)" }}>Aplicaciones este mes</p>
            <span style={{
              fontSize: 13, fontWeight: 700,
              color: quotaUsed >= quotaLimit ? "var(--color-error)" : "var(--color-accent)",
            }}>
              {quotaUsed} / {quotaLimit}
            </span>
          </div>
          <div style={{ height: 6, background: "var(--color-surface)", borderRadius: 100, overflow: "hidden" }}>
            <div style={{
              height: "100%",
              width: `${quotaPercent}%`,
              background: quotaUsed >= quotaLimit ? "var(--color-error)" : "var(--color-accent)",
              borderRadius: 100,
              transition: "width 600ms cubic-bezier(.4,0,.2,1)",
            }} />
          </div>
          {!isPremium && (
            <p style={{ fontSize: 12, color: "var(--color-ink-muted)", marginTop: 10 }}>
              Premium: aplicaciones ilimitadas + destacado para founders.
            </p>
          )}
        </div>

        {/* Stats */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr",
          gap: 12,
        }}>
          <StatCard label="Aplicaciones" value={applicationCount} />
          <StatCard label="Skills" value={skills.length} />
        </div>

        {/* Skills */}
        {skills.length > 0 && (
          <div style={{
            background: "var(--color-surface-alt)",
            borderRadius: "var(--radius-lg)",
            border: "1px solid var(--color-surface)",
            padding: "20px",
          }}>
            <p style={{ fontSize: 13, fontWeight: 600, color: "var(--color-ink-muted)", letterSpacing: "0.04em", textTransform: "uppercase", marginBottom: 14 }}>
              Mis skills
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {skills.map((s) => (
                <span key={s} className="chip chip-accent">{s}</span>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div style={{
      background: "var(--color-surface-alt)",
      borderRadius: "var(--radius-lg)",
      border: "1px solid var(--color-surface)",
      padding: "18px 20px",
    }}>
      <p className="font-display" style={{ fontSize: 32, fontWeight: 700, color: "var(--color-ink)", letterSpacing: "-0.04em", lineHeight: 1 }}>
        {value}
      </p>
      <p style={{ fontSize: 12, color: "var(--color-ink-muted)", marginTop: 6 }}>{label}</p>
    </div>
  );
}
