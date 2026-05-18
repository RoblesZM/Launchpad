"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const SKILLS = [
  "Product", "Diseño UX", "Frontend", "Backend", "Fullstack",
  "Data / Analytics", "Growth", "Marketing", "Ventas B2B",
  "Operaciones", "Finanzas", "Legal",
];

const STEPS = ["Skills", "Experiencia", "Actitud"];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [skills, setSkills] = useState<string[]>([]);
  const [experienceYears, setExperienceYears] = useState(0);
  const [answers, setAnswers] = useState({ initiative: 3, clarity: 3, commitment: 3 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function toggleSkill(s: string) {
    setSkills((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);
  }

  async function handleFinish() {
    setError("");
    setLoading(true);
    const res = await fetch("/api/onboarding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ skills, experienceYears, onboardingAnswers: answers }),
    });
    if (!res.ok) {
      const data = await res.json();
      setError(data.error ?? "Error al guardar");
      setLoading(false);
      return;
    }
    router.push("/feed");
    router.refresh();
  }

  return (
    <div style={{ minHeight: "100vh", background: "var(--color-bg)", display: "flex", flexDirection: "column", alignItems: "center", padding: "var(--space-6) var(--space-4)" }}>
      {/* Header */}
      <div style={{ width: "100%", maxWidth: 560 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "var(--space-6)" }}>
          <span style={{ color: "var(--color-accent)", fontSize: 20 }}>🚀</span>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 17, color: "var(--color-ink)", letterSpacing: "-0.01em" }}>launchpad</span>
        </div>

        {/* Stepper */}
        <div style={{ display: "flex", alignItems: "center", gap: 0, marginBottom: "var(--space-6)" }}>
          {STEPS.map((label, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", flex: i < STEPS.length - 1 ? 1 : "none" }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{
                  width: 32, height: 32, borderRadius: "50%",
                  background: i <= step ? "var(--color-accent)" : "var(--color-surface)",
                  color: i <= step ? "var(--color-surface-alt)" : "var(--color-ink-muted)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 14, fontWeight: 600, transition: "background 200ms",
                }}>
                  {i < step ? "✓" : i + 1}
                </div>
                <span style={{ fontSize: 11, color: i === step ? "var(--color-ink)" : "var(--color-ink-muted)", fontWeight: i === step ? 600 : 400 }}>
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div style={{ flex: 1, height: 2, background: i < step ? "var(--color-accent)" : "var(--color-surface)", margin: "0 8px", marginBottom: 20, transition: "background 200ms" }} />
              )}
            </div>
          ))}
        </div>

        {/* Steps */}
        <div style={{ background: "var(--color-surface)", borderRadius: "var(--radius-lg)", padding: "var(--space-5)", boxShadow: "var(--shadow-card)" }}>
          {step === 0 && <StepSkills skills={skills} toggle={toggleSkill} />}
          {step === 1 && <StepExperience value={experienceYears} onChange={setExperienceYears} />}
          {step === 2 && <StepAttitude answers={answers} onChange={setAnswers} />}

          {error && (
            <p style={{ fontSize: 14, color: "var(--color-error)", background: "rgba(178,69,47,.08)", borderRadius: "var(--radius-sm)", padding: "10px 12px", marginTop: "var(--space-4)" }}>
              {error}
            </p>
          )}

          {/* Navigation */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: "var(--space-5)", gap: "var(--space-3)" }}>
            {step > 0 ? (
              <button onClick={() => setStep((s) => s - 1)} style={backBtn}>← Atrás</button>
            ) : <div />}

            {step < STEPS.length - 1 ? (
              <button
                onClick={() => setStep((s) => s + 1)}
                disabled={step === 0 && skills.length === 0}
                style={{ ...nextBtn, opacity: step === 0 && skills.length === 0 ? 0.5 : 1 }}
              >
                Siguiente →
              </button>
            ) : (
              <button onClick={handleFinish} disabled={loading} style={nextBtn}>
                {loading ? "Guardando..." : "Ver oportunidades →"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StepSkills({ skills, toggle }: { skills: string[]; toggle: (s: string) => void }) {
  return (
    <div>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 600, color: "var(--color-ink)", marginBottom: 6 }}>
        ¿Cuáles son tus skills principales?
      </h2>
      <p style={{ fontSize: 15, color: "var(--color-ink-muted)", marginBottom: "var(--space-4)" }}>
        Selecciona todos los que apliquen.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
        {SKILLS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => toggle(s)}
            style={{
              padding: "8px 16px",
              borderRadius: "var(--radius-sm)",
              border: `1.5px solid ${skills.includes(s) ? "var(--color-accent)" : "var(--color-ink-muted)"}`,
              background: skills.includes(s) ? "rgba(196,106,63,.12)" : "var(--color-surface-alt)",
              color: skills.includes(s) ? "var(--color-accent)" : "var(--color-ink-soft)",
              fontFamily: "var(--font-body)",
              fontSize: 14,
              fontWeight: skills.includes(s) ? 600 : 400,
              cursor: "pointer",
              transition: "all 120ms",
            }}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

function StepExperience({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 600, color: "var(--color-ink)", marginBottom: 6 }}>
        ¿Cuántos años de experiencia tienes?
      </h2>
      <p style={{ fontSize: 15, color: "var(--color-ink-muted)", marginBottom: "var(--space-5)" }}>
        Considera cualquier tipo de trabajo relevante.
      </p>
      <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}>
        <input
          type="range" min={0} max={20} value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{ flex: 1, accentColor: "var(--color-accent)" }}
        />
        <span style={{ fontFamily: "var(--font-display)", fontSize: 36, fontWeight: 700, color: "var(--color-accent)", minWidth: 60, textAlign: "right" }}>
          {value}{value === 20 ? "+" : ""}
        </span>
      </div>
      <p style={{ fontSize: 14, color: "var(--color-ink-muted)", marginTop: "var(--space-2)" }}>
        {value === 0 ? "Sin experiencia profesional aún" :
         value === 1 ? "1 año" :
         value < 5 ? `${value} años — perfil junior/mid` :
         value < 10 ? `${value} años — perfil senior` :
         `${value}+ años — perfil experto`}
      </p>
    </div>
  );
}

const LIKERT_QUESTIONS = [
  { key: "initiative" as const, label: "¿Con qué frecuencia inicias proyectos sin que te lo pidan?", lo: "Rara vez", hi: "Siempre" },
  { key: "clarity" as const, label: "¿Qué tan claro tienes lo que quieres construir?", lo: "Poco claro", hi: "Muy claro" },
  { key: "commitment" as const, label: "¿Cuántas horas semanales puedes comprometer?", lo: "1-5 h/sem", hi: "20+ h/sem" },
];

function StepAttitude({ answers, onChange }: {
  answers: { initiative: number; clarity: number; commitment: number };
  onChange: (a: typeof answers) => void;
}) {
  return (
    <div>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 600, color: "var(--color-ink)", marginBottom: 6 }}>
        Cuéntanos cómo trabajas
      </h2>
      <p style={{ fontSize: 15, color: "var(--color-ink-muted)", marginBottom: "var(--space-5)" }}>
        Sé honesto — esto ayuda a encontrar el match correcto.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
        {LIKERT_QUESTIONS.map(({ key, label, lo, hi }) => (
          <div key={key}>
            <p style={{ fontSize: 15, fontWeight: 500, color: "var(--color-ink)", marginBottom: "var(--space-3)" }}>{label}</p>
            <div style={{ display: "flex", gap: "var(--space-2)" }}>
              {[1, 2, 3, 4, 5].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => onChange({ ...answers, [key]: v })}
                  style={{
                    flex: 1, padding: "12px 0",
                    borderRadius: "var(--radius-sm)",
                    border: `1.5px solid ${answers[key] === v ? "var(--color-accent)" : "var(--color-surface-alt)"}`,
                    background: answers[key] === v ? "rgba(196,106,63,.12)" : "var(--color-surface-alt)",
                    color: answers[key] === v ? "var(--color-accent)" : "var(--color-ink-soft)",
                    fontFamily: "var(--font-display)",
                    fontSize: 18, fontWeight: 700,
                    cursor: "pointer", transition: "all 120ms",
                  }}
                >
                  {v}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
              <span style={{ fontSize: 12, color: "var(--color-ink-muted)" }}>{lo}</span>
              <span style={{ fontSize: 12, color: "var(--color-ink-muted)" }}>{hi}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const nextBtn: React.CSSProperties = {
  background: "var(--color-accent)",
  color: "var(--color-surface-alt)",
  border: "none",
  borderRadius: "var(--radius-md)",
  padding: "12px 28px",
  fontSize: 15,
  fontWeight: 500,
  fontFamily: "var(--font-body)",
  cursor: "pointer",
  boxShadow: "var(--shadow-cta)",
};

const backBtn: React.CSSProperties = {
  background: "transparent",
  color: "var(--color-ink-soft)",
  border: "1.5px solid var(--color-surface)",
  borderRadius: "var(--radius-md)",
  padding: "12px 20px",
  fontSize: 15,
  fontFamily: "var(--font-body)",
  cursor: "pointer",
};
