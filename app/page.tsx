// Landing page — spec §13
// Full-viewport, 3 Z-layers: background poster/video, slogan, navbar+CTAs.

export default function LandingPage() {
  return (
    <>
      <style>{`
        .cta-primary {
          display: inline-block;
          background: var(--color-accent);
          color: var(--color-surface-alt);
          font-family: var(--font-body);
          font-size: 16px;
          font-weight: 500;
          padding: 16px 36px;
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-cta);
          text-decoration: none;
          transition: background 160ms, transform 160ms;
        }
        .cta-primary:hover {
          background: var(--color-accent-hover);
          transform: translateY(-2px);
        }
        .cta-secondary {
          display: inline-block;
          background: transparent;
          color: var(--color-bg);
          font-family: var(--font-body);
          font-size: 16px;
          font-weight: 500;
          padding: 16px 36px;
          border-radius: var(--radius-md);
          border: 1.5px solid var(--color-bg);
          text-decoration: none;
        }
        .nav-login {
          color: var(--color-bg);
          font-size: 16px;
          font-weight: 500;
          text-decoration: none;
        }
        @media (max-width: 640px) {
          .cta-primary, .cta-secondary { width: 100%; text-align: center; }
          .cta-row { flex-direction: column; align-items: stretch; }
        }
      `}</style>

      <div
        className="relative h-screen w-screen overflow-hidden"
        style={{ background: "var(--color-ink)" }}
      >
        {/* Layer 0 — Background */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background: `linear-gradient(to bottom, var(--color-surface) 0%, var(--color-ink) 100%)`,
          }}
          aria-hidden="true"
        >
          <div
            className="absolute inset-0"
            style={{ background: "rgba(46,34,24,.55)" }}
          />
        </div>

        {/* Layer 2 — Fixed Navbar */}
        <nav
          className="fixed top-0 left-0 right-0 z-20 flex items-center justify-between"
          style={{ padding: "var(--space-4)" }}
        >
          <div className="flex items-center gap-2">
            <span style={{ color: "var(--color-accent)", fontSize: 24 }}>🚀</span>
            <span
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-bg)",
                fontWeight: 600,
                fontSize: 18,
                letterSpacing: "-0.01em",
              }}
            >
              launchpad
            </span>
          </div>
          <a href="/login" className="nav-login">Log in</a>
        </nav>

        {/* Layer 1 — Slogan + CTAs */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-6">
          <h1
            className="text-slogan"
            style={{
              color: "var(--color-bg)",
              opacity: 0.92,
              mixBlendMode: "soft-light",
            }}
          >
            CONNECT
            <br />
            AND
            <br />
            CREATE
          </h1>

          <div
            className="cta-row flex items-center mt-8"
            style={{ gap: "var(--space-3)" }}
          >
            <a href="/signup" className="cta-primary">Create account</a>
            <a href="/login" className="cta-secondary">Log in</a>
          </div>
        </div>
      </div>
    </>
  );
}
