"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const SKILLS = [
  "Product", "Diseño UX", "Frontend", "Backend", "Fullstack",
  "Data / Analytics", "Growth", "Marketing", "Ventas B2B",
  "Operaciones", "Finanzas", "Legal",
];

const STEPS = [
  { label: "Skills", desc: "¿En qué eres bueno?" },
  { label: "Experiencia", desc: "¿Cuánto tiempo llevas?" },
  { label: "Actitud", desc: "¿Cómo trabajas?" },
];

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
      setError(data.error ?? "Error al guardar. Intenta de nuevo.");
      setLoading(false);
      return;
    }
    router.push("/feed");
    router.refresh();
  }

  const canAdvance = step === 0 ? skills.length > 0 : true;

  return (
    <div style={{ minHeight: "100svh", background: "var(--color-bg)", display: "flex", flexDirection: "column" }}>

      {/* Top bar */}
      <div style={{ padding: "20px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid var(--color-surface)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C46A3F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
            <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
            <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
          </svg>
          <span className="font-display" style={{ fontSize: 16, fontWeight: 600, color: "var(--color-ink)", letterSpacing: "-0.01em" }}>launchpad</span>
        </div>
        <span style={{ fontSize: 13, color: "var(--color-ink-muted)" }}>Paso {step + 1} de {STEPS.length}</span>
      </div>

      {/* Progress bar */}
      <div style={{ height: 3, background: "var(--color-surface)" }}>
        <div style={{
          height: "100%",
          width: `${((step + 1) / STEPS.length) * 100}%`,
          background: "var(--color-accent)",
          transition: "width 400ms cubic-bezier(.4,0,.2,1)",
          borderRadius: "0 2px 2px 0",
        }} />
      </div>

      {/* Main content */}
      <div style={{ flex: 1, display: "flex", alignItems: "flex-start", justifyContent: "center", padding: "40px 24px 32px" }}>
        <div style={{ width: "100%", maxWidth: 580 }}>

          {/* Step header */}
          <div style={{ marginBottom: 32 }}>
            <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--color-accent)", marginBottom: 8 }}>
              {STEPS[step].desc}
            </p>
            <h1 className="font-display" style={{ fontSize: "clamp(24px,4vw,34px)", fontWeight: 700, color: "var(--color-ink)", letterSpacing: "-0.02em", lineHeight: 1.2 }}>
              {step === 0 && "¿Cuáles son tus skills?"}
              {step === 1 && "¿Cuánta experiencia tienes?"}
              {step === 2 && "¿Cómo es tu forma de trabajar?"}
            </h1>
          </div>

          {/* Step content */}
          <div className="animate-fade-up" key={step}>
            {step === 0 && <StepSkills skills={skills} toggle={toggleSkill} />}
            {step === 1 && <StepExperience value={experienceYears} onChange={setExperienceYears} />}
            {step === 2 && <StepAttitude answers={answers} onChange={setAnswers} />}
          </div>

          {error && (
            <div style={{
              background: "rgba(178,69,47,.08)", border: "1px solid rgba(178,69,47,.25)",
              borderRadius: "var(--radius-sm)", padding: "10px 14px",
              fontSize: 14, color: "var(--color-error)", marginTop: 20,
            }}>
              {error}
            </div>
          )}

          {/* Navigation */}
          <div style={{ display: "flex", justifyContent: step > 0 ? "space-between" : "flex-end", marginTop: 36, gap: 12 }}>
            {step > 0 && (
              <button onClick={() => setStep((s) => s - 1)} className="btn-ghost">
                ← Atrás
              </button>
            )}

            {step < STEPS.length - 1 ? (
              <button
                onClick={() => setStep((s) => s + 1)}
                disabled={!canAdvance}
                className="btn-primary"
                style={{ opacity: canAdvance ? 1 : 0.45 }}
              >
                Siguiente →
              </button>
            ) : (
              <button onClick={handleFinish} disabled={loading} className="btn-primary">
                {loading ? "Guardando…" : "Ver oportunidades 🚀"}
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

/* ── Step 1: Skills ── */
function StepSkills({ skills, toggle }: { skills: string[]; toggle: (s: string) => void }) {
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {SKILLS.map((s) => {
          const active = skills.includes(s);
          return (
            <button
              key={s}
              type="button"
              onClick={() => toggle(s)}
              style={{
                padding: "10px 18px",
                borderRadius: "var(--radius-md)",
                border: `1.5px solid ${active ? "var(--color-accent)" : "var(--color-surface)"}`,
                background: active ? "rgba(196,106,63,.1)" : "var(--color-surface-alt)",
                color: active ? "var(--color-accent)" : "var(--color-ink-soft)",
                fontFamily: "var(--font-body)",
                fontSize: 15,
                fontWeight: active ? 600 : 400,
                cursor: "pointer",
                transition: "all 150ms",
                boxShadow: active ? "0 0 0 3px rgba(196,106,63,.12)" : "none",
              }}
            >
              {active && <span style={{ marginRight: 6 }}>✓</span>}
              {s}
            </button>
          );
        })}
      </div>
      {skills.length > 0 && (
        <p style={{ fontSize: 13, color: "var(--color-accent)", fontWeight: 600, marginTop: 16 }}>
          {skills.length} seleccionado{skills.length !== 1 ? "s" : ""}
        </p>
      )}
    </div>
  );
}

/* ── Step 2: Experience ── */
function StepExperience({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const label =
    value === 0 ? "Sin experiencia profesional aún — ¡todos empezamos así!" :
    value === 1 ? "1 año — perfil junior en crecimiento" :
    value < 4 ? `${value} años — perfil junior/mid` :
    value < 8 ? `${value} años — perfil mid/senior` :
    value < 12 ? `${value} años — perfil senior` :
    `${value}+ años — perfil experto`;

  return (
    <div>
      {/* Big number */}
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <span className="font-display" style={{
          fontSize: 96, fontWeight: 700, color: "var(--color-accent)",
          letterSpacing: "-0.04em", lineHeight: 1,
          transition: "all 200ms",
        }}>
          {value}
        </span>
        <span className="font-display" style={{ fontSize: 40, color: "var(--color-ink-muted)", fontWeight: 600 }}>
          {value === 20 ? "+" : ""}&nbsp;años
        </span>
      </div>

      {/* Slider */}
      <input
        type="range" min={0} max={20} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ width: "100%", accentColor: "var(--color-accent)", height: 6, cursor: "pointer" }}
      />

      {/* Labels */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
        <span style={{ fontSize: 12, color: "var(--color-ink-muted)" }}>0</span>
        <span style={{ fontSize: 12, color: "var(--color-ink-muted)" }}>20+</span>
      </div>

      <p style={{
        marginTop: 20, fontSize: 15, color: "var(--color-ink-soft)",
        background: "var(--color-surface)", borderRadius: "var(--radius-md)",
        padding: "12px 16px", lineHeight: 1.5,
      }}>
        {label}
      </p>
    </div>
  );
}

/* ── Step 3: Attitude ── */
const QUESTIONS = [
  { key: "initiative" as const, label: "¿Con qué frecuencia inicias proyectos sin que te lo pidan?", lo: "Casi nunca", hi: "Siempre" },
  { key: "clarity" as const, label: "¿Qué tan claro tienes lo que quieres construir?", lo: "Poco claro", hi: "Muy claro" },
  { key: "commitment" as const, label: "¿Cuántas horas semanales puedes comprometer?", lo: "1–5 h/sem", hi: "20+ h/sem" },
];

function StepAttitude({ answers, onChange }: {
  answers: { initiative: number; clarity: number; commitment: number };
  onChange: (a: typeof answers) => void;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      {QUESTIONS.map(({ key, label, lo, hi }) => (
        <div key={key}>
          <p style={{ fontSize: 15, fontWeight: 500, color: "var(--color-ink)", marginBottom: 14, lineHeight: 1.45 }}>
            {label}
          </p>
          <div style={{ display: "flex", gap: 8 }}>
            {[1, 2, 3, 4, 5].map((v) => {
              const active = answers[key] === v;
              return (
                <button
                  key={v}
                  type="button"
                  onClick={() => onChange({ ...answers, [key]: v })}
                  style={{
                    flex: 1, padding: "14px 0",
                    borderRadius: "var(--radius-md)",
                    border: `1.5px solid ${active ? "var(--color-accent)" : "var(--color-surface)"}`,
                    background: active ? "rgba(196,106,63,.1)" : "var(--color-surface-alt)",
                    color: active ? "var(--color-accent)" : "var(--color-ink-muted)",
                    fontFamily: "var(--font-display)",
                    fontSize: 20, fontWeight: 700,
                    cursor: "pointer",
                    transition: "all 150ms",
                    boxShadow: active ? "0 0 0 3px rgba(196,106,63,.12)" : "none",
                  }}
                >
                  {v}
                </button>
              );
            })}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
            <span style={{ fontSize: 12, color: "var(--color-ink-muted)" }}>{lo}</span>
            <span style={{ fontSize: 12, color: "var(--color-ink-muted)" }}>{hi}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
