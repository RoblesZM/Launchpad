"use client";

import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${location.origin}/auth/callback` },
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    // Si la sesión ya está activa (confirmación desactivada), va directo al onboarding
    if (data.session) {
      router.push("/onboarding");
      router.refresh();
      return;
    }

    setSuccess(true);
    setLoading(false);
  }

  async function handleGoogle() {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${location.origin}/auth/callback` },
    });
  }

  if (success) {
    return (
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 48, marginBottom: "var(--space-3)" }}>📬</div>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 600, color: "var(--color-ink)", marginBottom: "var(--space-2)" }}>
          Revisa tu email
        </h2>
        <p style={{ fontSize: 15, color: "var(--color-ink-muted)", lineHeight: 1.6 }}>
          Te enviamos un enlace de confirmación a <strong style={{ color: "var(--color-ink)" }}>{email}</strong>.
          Haz clic en el enlace para activar tu cuenta.
        </p>
      </div>
    );
  }

  return (
    <>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 600, color: "var(--color-ink)", marginBottom: "var(--space-2)" }}>
        Crea tu cuenta
      </h1>
      <p style={{ fontSize: 15, color: "var(--color-ink-muted)", marginBottom: "var(--space-5)" }}>
        ¿Ya tienes cuenta?{" "}
        <a href="/login" style={{ color: "var(--color-accent)", textDecoration: "none", fontWeight: 500 }}>
          Entrar
        </a>
      </p>

      <form onSubmit={handleSignup} style={{ display: "flex", flexDirection: "column", gap: "var(--space-3)" }}>
        <Field label="Email" type="email" value={email} onChange={setEmail} placeholder="tu@email.com" />
        <Field label="Contraseña" type="password" value={password} onChange={setPassword} placeholder="Mínimo 8 caracteres" />

        {error && (
          <p style={{ fontSize: 14, color: "var(--color-error)", background: "rgba(178,69,47,.08)", borderRadius: "var(--radius-sm)", padding: "10px 12px" }}>
            {error}
          </p>
        )}

        <button type="submit" disabled={loading} style={primaryBtn}>
          {loading ? "Creando cuenta..." : "Crear cuenta"}
        </button>
      </form>

      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", margin: "var(--space-4) 0" }}>
        <hr style={{ flex: 1, border: "none", borderTop: "1px solid var(--color-ink-muted)", opacity: 0.3 }} />
        <span style={{ fontSize: 13, color: "var(--color-ink-muted)" }}>o</span>
        <hr style={{ flex: 1, border: "none", borderTop: "1px solid var(--color-ink-muted)", opacity: 0.3 }} />
      </div>

      <button type="button" onClick={handleGoogle} style={secondaryBtn}>
        <GoogleIcon /> Continuar con Google
      </button>

      <p style={{ fontSize: 12, color: "var(--color-ink-muted)", textAlign: "center", marginTop: "var(--space-4)", lineHeight: 1.5 }}>
        Al crear una cuenta aceptas los términos de uso y la política de privacidad.
      </p>
    </>
  );
}

function Field({ label, type, value, onChange, placeholder }: {
  label: string; type: string; value: string;
  onChange: (v: string) => void; placeholder: string;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: 14, fontWeight: 500, color: "var(--color-ink-soft)" }}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required
        minLength={type === "password" ? 8 : undefined}
        style={{
          background: "var(--color-surface-alt)",
          border: "1.5px solid transparent",
          borderRadius: "var(--radius-sm)",
          padding: "10px 14px",
          fontSize: 16,
          color: "var(--color-ink)",
          outline: "none",
          transition: "border-color 120ms",
          fontFamily: "var(--font-body)",
        }}
        onFocus={(e) => (e.target.style.borderColor = "var(--color-accent)")}
        onBlur={(e) => (e.target.style.borderColor = "transparent")}
      />
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
      <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" fill="#34A853"/>
      <path d="M3.964 10.71c-.18-.54-.282-1.117-.282-1.71s.102-1.17.282-1.71V4.958H.957C.347 6.173 0 7.548 0 9s.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
      <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.958L3.964 6.29C4.672 4.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
    </svg>
  );
}

const primaryBtn: React.CSSProperties = {
  background: "var(--color-accent)",
  color: "var(--color-surface-alt)",
  border: "none",
  borderRadius: "var(--radius-md)",
  padding: "13px 0",
  fontSize: 16,
  fontWeight: 500,
  fontFamily: "var(--font-body)",
  cursor: "pointer",
  boxShadow: "var(--shadow-cta)",
  width: "100%",
};

const secondaryBtn: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 10,
  background: "var(--color-surface-alt)",
  color: "var(--color-ink)",
  border: "1.5px solid var(--color-ink-muted)",
  borderRadius: "var(--radius-md)",
  padding: "11px 0",
  fontSize: 15,
  fontWeight: 500,
  fontFamily: "var(--font-body)",
  cursor: "pointer",
  width: "100%",
  opacity: 0.7,
};
