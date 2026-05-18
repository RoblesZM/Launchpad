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
      email, password,
      options: { emailRedirectTo: `${location.origin}/auth/callback` },
    });
    if (error) { setError(error.message); setLoading(false); return; }
    if (data.session) { router.push("/onboarding"); router.refresh(); return; }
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
      <div className="animate-fade-up" style={{ textAlign: "center" }}>
        <div style={{ fontSize: 52, marginBottom: 16 }}>📬</div>
        <h2 className="font-display" style={{ fontSize: 26, fontWeight: 700, color: "var(--color-ink)", letterSpacing: "-0.02em", marginBottom: 10 }}>
          Revisa tu email
        </h2>
        <p style={{ fontSize: 15, color: "var(--color-ink-muted)", lineHeight: 1.65 }}>
          Enviamos un enlace de confirmación a{" "}
          <strong style={{ color: "var(--color-ink)" }}>{email}</strong>.
          <br />Haz clic en el enlace para activar tu cuenta.
        </p>
        <a href="/login" style={{ display: "inline-block", marginTop: 28, color: "var(--color-accent)", fontWeight: 600, textDecoration: "none", fontSize: 15 }}>
          ← Volver al login
        </a>
      </div>
    );
  }

  return (
    <div className="animate-fade-up">
      <h1 className="font-display" style={{ fontSize: 30, fontWeight: 700, color: "var(--color-ink)", letterSpacing: "-0.02em", marginBottom: 6 }}>
        Crea tu cuenta
      </h1>
      <p style={{ fontSize: 15, color: "var(--color-ink-muted)", marginBottom: 32 }}>
        ¿Ya tienes cuenta?{" "}
        <a href="/login" style={{ color: "var(--color-accent)", textDecoration: "none", fontWeight: 600 }}>
          Entrar →
        </a>
      </p>

      <form onSubmit={handleSignup} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <Field label="Email" type="email" value={email} onChange={setEmail} placeholder="tu@email.com" />
        <Field label="Contraseña" type="password" value={password} onChange={setPassword} placeholder="Mínimo 8 caracteres" minLength={8} />

        {error && (
          <div style={{
            background: "rgba(178,69,47,.08)", border: "1px solid rgba(178,69,47,.25)",
            borderRadius: "var(--radius-sm)", padding: "10px 14px",
            fontSize: 14, color: "var(--color-error)", lineHeight: 1.5,
          }}>
            {error}
          </div>
        )}

        <button type="submit" disabled={loading} className="btn-primary" style={{ width: "100%", marginTop: 4 }}>
          {loading ? "Creando cuenta…" : "Crear cuenta"}
        </button>
      </form>

      <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "24px 0" }}>
        <hr style={{ flex: 1, border: "none", borderTop: "1px solid var(--color-surface)" }} />
        <span style={{ fontSize: 13, color: "var(--color-ink-muted)", flexShrink: 0 }}>o continúa con</span>
        <hr style={{ flex: 1, border: "none", borderTop: "1px solid var(--color-surface)" }} />
      </div>

      <button type="button" onClick={handleGoogle} style={{
        display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
        width: "100%", padding: "11px 0",
        background: "var(--color-surface-alt)", border: "1.5px solid var(--color-surface)",
        borderRadius: "var(--radius-md)", color: "var(--color-ink)",
        fontSize: 15, fontWeight: 500, fontFamily: "var(--font-body)", cursor: "pointer",
      }}>
        <GoogleIcon /> Continuar con Google
      </button>

      <p style={{ fontSize: 12, color: "var(--color-ink-muted)", textAlign: "center", marginTop: 24, lineHeight: 1.6 }}>
        Al crear una cuenta aceptas nuestros{" "}
        <span style={{ textDecoration: "underline", cursor: "pointer" }}>términos de uso</span>
        {" "}y la{" "}
        <span style={{ textDecoration: "underline", cursor: "pointer" }}>política de privacidad</span>.
      </p>
    </div>
  );
}

function Field({ label, type, value, onChange, placeholder, minLength }: {
  label: string; type: string; value: string;
  onChange: (v: string) => void; placeholder: string; minLength?: number;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <label style={{ fontSize: 13, fontWeight: 600, color: "var(--color-ink-soft)", letterSpacing: "0.01em" }}>
        {label}
      </label>
      <input
        type={type} value={value} onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder} required minLength={minLength}
        className="lp-input"
      />
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={{ flexShrink: 0 }}>
      <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z" fill="#4285F4"/>
      <path d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z" fill="#34A853"/>
      <path d="M3.964 10.71c-.18-.54-.282-1.117-.282-1.71s.102-1.17.282-1.71V4.958H.957C.347 6.173 0 7.548 0 9s.348 2.827.957 4.042l3.007-2.332z" fill="#FBBC05"/>
      <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.958L3.964 6.29C4.672 4.163 6.656 3.58 9 3.58z" fill="#EA4335"/>
    </svg>
  );
}
