import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

export default async function ApplicationsPage() {
  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const applications = await prisma.application.findMany({
    where: { userId: user.id },
    include: {
      position: {
        include: { startup: { select: { name: true, stage: true, location: true } } },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div style={{ minHeight: "100svh" }}>

      {/* Header */}
      <div style={{
        padding: "24px 24px 20px",
        borderBottom: "1px solid var(--color-surface)",
      }}>
        <h1 className="font-display" style={{ fontSize: 22, fontWeight: 700, color: "var(--color-ink)", letterSpacing: "-0.02em" }}>
          Mis Aplicaciones
        </h1>
        <p style={{ fontSize: 13, color: "var(--color-ink-muted)", marginTop: 4 }}>
          {applications.length} aplicacion{applications.length !== 1 ? "es" : ""} enviada{applications.length !== 1 ? "s" : ""}
        </p>
      </div>

      {applications.length === 0 ? (
        <div style={{
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          padding: "80px 24px", textAlign: "center",
        }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>📋</div>
          <h2 className="font-display" style={{
            fontSize: 22, fontWeight: 700, color: "var(--color-ink)",
            letterSpacing: "-0.02em", marginBottom: 10,
          }}>
            Sin aplicaciones aún
          </h2>
          <p style={{ fontSize: 14, color: "var(--color-ink-muted)", lineHeight: 1.65, maxWidth: 280 }}>
            Ve al feed y desliza hacia la derecha para aplicar a posiciones que te interesen.
          </p>
          <a
            href="/feed"
            className="btn-primary"
            style={{ marginTop: 24, display: "inline-block", textDecoration: "none" }}
          >
            Ver posiciones →
          </a>
        </div>
      ) : (
        <div style={{ padding: "16px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
          {applications.map((app) => (
            <ApplicationCard key={app.id} app={app} />
          ))}
        </div>
      )}
    </div>
  );
}

type Application = {
  id: string;
  createdAt: Date;
  position: {
    title: string;
    compensation: string | null;
    remote: boolean;
    startup: { name: string; stage: string; location: string | null };
  };
};

function ApplicationCard({ app }: { app: Application }) {
  const date = new Intl.DateTimeFormat("es", { day: "numeric", month: "short", year: "numeric" }).format(new Date(app.createdAt));

  return (
    <div style={{
      background: "var(--color-surface-alt)",
      borderRadius: "var(--radius-lg)",
      border: "1px solid var(--color-surface)",
      padding: "18px 20px",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
        <span className="chip chip-accent">{app.position.startup.stage}</span>
        <span style={{
          fontSize: 11, color: "var(--color-ink-muted)",
          background: "var(--color-surface)",
          padding: "3px 10px", borderRadius: 100,
        }}>
          {date}
        </span>
      </div>

      <h3 className="font-display" style={{
        fontSize: 17, fontWeight: 700, color: "var(--color-ink)",
        letterSpacing: "-0.01em", lineHeight: 1.25, marginBottom: 2,
      }}>
        {app.position.title}
      </h3>
      <p style={{ fontSize: 13, color: "var(--color-ink-muted)" }}>
        {app.position.startup.name}
        {app.position.startup.location ? ` · ${app.position.startup.location}` : ""}
      </p>

      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 12 }}>
        {app.position.remote && <span className="chip chip-muted">Remoto</span>}
        {app.position.compensation && <span className="chip chip-muted">{app.position.compensation}</span>}
        <span style={{
          display: "inline-flex", alignItems: "center", gap: 4,
          fontSize: 12, fontWeight: 600,
          color: "var(--color-success)",
          background: "rgba(107,127,78,.1)",
          border: "1px solid rgba(107,127,78,.25)",
          borderRadius: 100, padding: "4px 10px",
        }}>
          ✓ Aplicado
        </span>
      </div>
    </div>
  );
}
