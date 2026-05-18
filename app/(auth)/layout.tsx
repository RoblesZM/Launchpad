export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{`
        .auth-left { display: none; }
        @media (min-width: 768px) { .auth-left { display: flex; } }
        .auth-mobile-logo { display: flex; }
        @media (min-width: 768px) { .auth-mobile-logo { display: none; } }
      `}</style>

      <div style={{ display: "flex", minHeight: "100svh" }}>

        {/* Left panel — branding */}
        <div className="auth-left landing-bg" style={{
          flex: "0 0 42%",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "32px 40px",
          position: "relative",
          overflow: "hidden",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, position: "relative", zIndex: 2 }}>
            <RocketSVG />
            <span className="font-display" style={{ color: "#F4EDE3", fontSize: 18, fontWeight: 600, letterSpacing: "-0.02em" }}>
              launchpad
            </span>
          </div>

          <div style={{ position: "relative", zIndex: 2 }}>
            <p className="font-display" style={{
              color: "#F4EDE3",
              fontSize: "clamp(26px, 3vw, 40px)",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
              marginBottom: 20,
            }}>
              &ldquo;El talento existe.<br />Solo necesita<br />el proyecto correcto.&rdquo;
            </p>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {["Founders", "Builders", "LATAM"].map((t) => (
                <span key={t} style={{
                  background: "rgba(196,106,63,.2)", border: "1px solid rgba(196,106,63,.4)",
                  color: "#C46A3F", borderRadius: 100, padding: "4px 12px",
                  fontSize: 12, fontWeight: 600, letterSpacing: "0.04em",
                }}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: 28, position: "relative", zIndex: 2 }}>
            {[{ n: "15", l: "startups" }, { n: "38", l: "posiciones" }, { n: "LATAM", l: "enfoque" }].map(({ n, l }) => (
              <div key={l}>
                <div className="font-display" style={{ color: "#F4EDE3", fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>{n}</div>
                <div style={{ color: "rgba(244,237,227,.5)", fontSize: 12 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right panel — form */}
        <div style={{
          flex: 1, display: "flex", alignItems: "center", justifyContent: "center",
          background: "var(--color-bg)", padding: "40px 24px",
        }}>
          <div style={{ width: "100%", maxWidth: 400 }}>
            <div className="auth-mobile-logo" style={{ alignItems: "center", gap: 8, marginBottom: 36 }}>
              <RocketSVG />
              <span className="font-display" style={{ color: "var(--color-ink)", fontSize: 17, fontWeight: 600, letterSpacing: "-0.02em" }}>
                launchpad
              </span>
            </div>
            {children}
          </div>
        </div>

      </div>
    </>
  );
}

function RocketSVG() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#C46A3F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/>
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
    </svg>
  );
}
