export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "var(--color-bg)" }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          background: "var(--color-surface)",
          borderRadius: "var(--radius-lg)",
          boxShadow: "var(--shadow-card)",
          padding: "var(--space-6) var(--space-5)",
        }}
      >
        <div className="flex items-center gap-2 mb-8">
          <span style={{ color: "var(--color-accent)", fontSize: 22 }}>🚀</span>
          <span
            style={{
              fontFamily: "var(--font-display)",
              color: "var(--color-ink)",
              fontWeight: 600,
              fontSize: 18,
              letterSpacing: "-0.01em",
            }}
          >
            launchpad
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}
