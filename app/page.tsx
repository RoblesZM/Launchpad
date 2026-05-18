// Landing page — §13. Full-viewport, 3 Z-layers.
// Layer 0: warm dark background + grain. Layer 1: slogan. Layer 2: navbar + CTAs.

export default function LandingPage() {
  return (
    <div className="landing-bg" style={{ position: "relative", minHeight: "100svh", overflow: "hidden" }}>

      {/* ── Layer 2: Fixed Navbar ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 30,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "20px 32px",
        background: "linear-gradient(to bottom, rgba(30,18,8,.6) 0%, transparent 100%)",
      }}>
        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <RocketIcon />
          <span className="font-display" style={{ color: "#F4EDE3", fontSize: 18, fontWeight: 600, letterSpacing: "-0.02em" }}>
            launchpad
          </span>
        </span>
        <a href="/login" style={{ color: "rgba(244,237,227,.8)", fontSize: 15, fontWeight: 500, textDecoration: "none", transition: "color 150ms" }}
          onMouseEnter={undefined} // hover via CSS below
        >
          Log in →
        </a>
      </nav>

      {/* ── Layer 1: Hero content ── */}
      <div style={{
        position: "relative", zIndex: 2,
        minHeight: "100svh",
        display: "grid",
        gridTemplateColumns: "1fr",
        alignItems: "center",
        padding: "100px 32px 60px",
        maxWidth: 1200,
        margin: "0 auto",
        gap: 48,
      }}>

        {/* Desktop: side by side */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "minmax(0,1.1fr) minmax(0,0.9fr)",
          gap: 64,
          alignItems: "center",
        }}>

          {/* Left: slogan + sub + CTAs */}
          <div>
            {/* Eyebrow */}
            <div className="animate-fade-up" style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "rgba(196,106,63,.15)",
              border: "1px solid rgba(196,106,63,.35)",
              borderRadius: 100,
              padding: "6px 14px",
              marginBottom: 28,
            }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#C46A3F", display: "inline-block" }} />
              <span className="font-body" style={{ color: "#C46A3F", fontSize: 13, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase" }}>
                Early access · LATAM
              </span>
            </div>

            {/* Slogan */}
            <h1 className="text-slogan animate-fade-up anim-delay-1" style={{ color: "#F4EDE3" }}>
              CONNECT
              <br />
              <span style={{ color: "#C46A3F" }}>AND</span>
              <br />
              CREATE
            </h1>

            {/* Tagline */}
            <p className="animate-fade-up anim-delay-2" style={{
              color: "rgba(244,237,227,.65)",
              fontSize: 18,
              lineHeight: 1.65,
              marginTop: 28,
              maxWidth: 440,
              fontFamily: "var(--font-body)",
            }}>
              Matching tipo swipe para founders, builders y cofounders en LATAM.
              Desliza una posición, aplica, construye algo real.
            </p>

            {/* CTAs */}
            <div className="animate-fade-up anim-delay-3" style={{ display: "flex", gap: 12, marginTop: 40, flexWrap: "wrap" }}>
              <a href="/signup" className="btn-primary" style={{ fontSize: 16, padding: "14px 32px" }}>
                Crear cuenta
              </a>
              <a href="/login" className="btn-outline" style={{ fontSize: 16, padding: "14px 32px" }}>
                Log in
              </a>
            </div>

            {/* Social proof */}
            <div style={{ display: "flex", gap: 32, marginTop: 48 }}>
              {[
                { n: "15", label: "startups activas" },
                { n: "38", label: "posiciones abiertas" },
                { n: "LATAM", label: "enfoque regional" },
              ].map(({ n, label }) => (
                <div key={label}>
                  <div className="font-display" style={{ color: "#F4EDE3", fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em" }}>{n}</div>
                  <div style={{ color: "rgba(244,237,227,.5)", fontSize: 13, marginTop: 2 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: floating position card preview */}
          <div style={{ display: "flex", justifyContent: "center", position: "relative" }}>
            {/* Glow behind card */}
            <div style={{
              position: "absolute", inset: "-30px",
              background: "radial-gradient(circle, rgba(196,106,63,.20) 0%, transparent 70%)",
              filter: "blur(20px)",
              pointerEvents: "none",
            }} />

            <div className="animate-float" style={{
              position: "relative", zIndex: 1,
              width: "100%", maxWidth: 340,
            }}>
              <MockPositionCard />
            </div>

            {/* Small floating badge */}
            <div style={{
              position: "absolute", bottom: -16, right: -8,
              background: "var(--color-success)",
              color: "#fff",
              fontSize: 12, fontWeight: 600,
              padding: "6px 14px",
              borderRadius: 100,
              boxShadow: "0 4px 12px rgba(107,127,78,.4)",
            }}>
              ✓ Match encontrado
            </div>
          </div>

        </div>
      </div>

      {/* Bottom fade */}
      <div style={{
        position: "absolute", bottom: 0, left: 0, right: 0, height: 120, zIndex: 2,
        background: "linear-gradient(to top, rgba(30,18,8,.6) 0%, transparent 100%)",
        pointerEvents: "none",
      }} />
    </div>
  );
}

/* ── Mock position card ── */
function MockPositionCard() {
  return (
    <div style={{
      background: "var(--color-surface-alt)",
      borderRadius: "var(--radius-lg)",
      boxShadow: "0 24px 64px rgba(46,34,24,.35), 0 4px 16px rgba(46,34,24,.2)",
      overflow: "hidden",
      border: "1px solid rgba(244,237,227,.12)",
    }}>
      {/* Card header */}
      <div style={{ padding: "20px 20px 16px", borderBottom: "1px solid var(--color-surface)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
          <span className="chip chip-accent">MVP lanzado</span>
          <span className="font-display" style={{ fontSize: 22, fontWeight: 700, color: "var(--color-accent)", letterSpacing: "-0.02em" }}>87%</span>
        </div>
        <h3 className="font-display" style={{ fontSize: 19, fontWeight: 700, color: "var(--color-ink)", lineHeight: 1.25, letterSpacing: "-0.01em" }}>
          LexIA
        </h3>
        <p style={{ fontSize: 13, color: "var(--color-ink-muted)", marginTop: 2 }}>
          IA legal para pequeñas empresas · México
        </p>
      </div>

      {/* Position */}
      <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--color-surface)" }}>
        <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--color-ink-muted)", marginBottom: 6 }}>
          Posición abierta
        </p>
        <p className="font-display" style={{ fontSize: 17, fontWeight: 600, color: "var(--color-ink)", letterSpacing: "-0.01em" }}>
          ML Engineer
        </p>
        <p style={{ fontSize: 13, color: "var(--color-ink-soft)", marginTop: 4, lineHeight: 1.5 }}>
          Fine-tuning de LLMs sobre corpus legal. RAG + evaluación de outputs jurídicos.
        </p>
      </div>

      {/* Tags */}
      <div style={{ padding: "12px 20px", display: "flex", gap: 6, flexWrap: "wrap", borderBottom: "1px solid var(--color-surface)" }}>
        {["Remoto", "Equity", "20+ h/sem"].map((t) => (
          <span key={t} className="chip chip-muted">{t}</span>
        ))}
      </div>

      {/* Actions */}
      <div style={{ padding: "16px 20px", display: "flex", gap: 12 }}>
        <button style={{
          flex: 1, padding: "10px 0",
          background: "var(--color-surface)",
          border: "1.5px solid var(--color-surface)",
          borderRadius: "var(--radius-md)",
          color: "var(--color-ink-muted)",
          fontSize: 20, cursor: "pointer",
        }}>✕</button>
        <button style={{
          flex: 2, padding: "10px 0",
          background: "var(--color-accent)",
          border: "none",
          borderRadius: "var(--radius-md)",
          color: "#fff",
          fontSize: 15, fontWeight: 600,
          cursor: "pointer",
          boxShadow: "var(--shadow-cta)",
          fontFamily: "var(--font-body)",
        }}>Aplicar →</button>
      </div>
    </div>
  );
}

function RocketIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C46A3F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
    </svg>
  );
}
