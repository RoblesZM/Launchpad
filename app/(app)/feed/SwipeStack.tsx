"use client";

import { useState, useRef, useCallback } from "react";

type Startup = { name: string; description: string; stage: string; location: string };
type Position = {
  id: string; title: string; description: string; skills: string[];
  compensation: string | null; timeCommitment: string | null; remote: boolean;
  startup: Startup;
};

const THRESHOLD = 90; // px before snap decision

export function SwipeStack({ initialPositions }: { initialPositions: Position[] }) {
  const [cards, setCards] = useState(initialPositions);
  const [quotaError, setQuotaError] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "apply" | "skip" } | null>(null);
  const [dragging, setDragging] = useState<{ dx: number; dy: number } | null>(null);
  const startRef = useRef<{ x: number; y: number } | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const animatingRef = useRef(false);

  const showToast = useCallback((msg: string, type: "apply" | "skip") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 1600);
  }, []);

  const removeTop = useCallback(() => {
    setCards((prev) => prev.slice(1));
    setDragging(null);
    animatingRef.current = false;
  }, []);

  const handleApply = useCallback(async (card: Position) => {
    if (animatingRef.current) return;
    animatingRef.current = true;
    setQuotaError(false);

    const res = await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ positionId: card.id }),
    });

    if (res.status === 429) {
      setQuotaError(true);
      animatingRef.current = false;
      return;
    }

    showToast("✓ Aplicación enviada", "apply");
    removeTop();
  }, [removeTop, showToast]);

  const handleSkip = useCallback(async (card: Position) => {
    if (animatingRef.current) return;
    animatingRef.current = true;

    fetch("/api/swipes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ positionId: card.id }),
    });

    showToast("Omitido", "skip");
    removeTop();
  }, [removeTop, showToast]);

  // Pointer events for drag
  const onPointerDown = useCallback((e: React.PointerEvent) => {
    if (animatingRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startRef.current = { x: e.clientX, y: e.clientY };
    setDragging({ dx: 0, dy: 0 });
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!startRef.current) return;
    setDragging({
      dx: e.clientX - startRef.current.x,
      dy: e.clientY - startRef.current.y,
    });
  }, []);

  const onPointerUp = useCallback((e: React.PointerEvent) => {
    if (!startRef.current || !cards.length) return;
    const dx = e.clientX - startRef.current.x;
    startRef.current = null;
    setDragging(null);

    if (dx > THRESHOLD) handleApply(cards[0]);
    else if (dx < -THRESHOLD) handleSkip(cards[0]);
  }, [cards, handleApply, handleSkip]);

  if (!cards.length) {
    return (
      <div style={{ textAlign: "center", padding: "40px 24px" }}>
        <div style={{ fontSize: 56, marginBottom: 16 }}>🎉</div>
        <p className="font-display" style={{ fontSize: 22, fontWeight: 700, color: "var(--color-ink)", letterSpacing: "-0.02em" }}>
          ¡Lo viste todo!
        </p>
        <p style={{ fontSize: 14, color: "var(--color-ink-muted)", marginTop: 8 }}>
          Vuelve pronto, hay nuevas startups cada semana.
        </p>
      </div>
    );
  }

  const top = cards[0];
  const rotation = dragging ? dragging.dx * 0.08 : 0;
  const applyOpacity = dragging ? Math.min(Math.max(dragging.dx / THRESHOLD, 0), 1) : 0;
  const skipOpacity = dragging ? Math.min(Math.max(-dragging.dx / THRESHOLD, 0), 1) : 0;

  return (
    <div style={{ width: "100%", maxWidth: 400, padding: "0 16px", position: "relative" }}>

      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed", top: 20, left: "50%", transform: "translateX(-50%)",
          zIndex: 100,
          background: toast.type === "apply" ? "var(--color-success)" : "var(--color-surface-alt)",
          color: toast.type === "apply" ? "#fff" : "var(--color-ink)",
          border: `1px solid ${toast.type === "apply" ? "transparent" : "var(--color-surface)"}`,
          padding: "10px 20px", borderRadius: 100,
          fontSize: 14, fontWeight: 600,
          boxShadow: "0 4px 20px rgba(0,0,0,.15)",
          pointerEvents: "none",
          whiteSpace: "nowrap",
        }}>
          {toast.msg}
        </div>
      )}

      {/* Quota error banner */}
      {quotaError && (
        <div style={{
          background: "rgba(178,69,47,.08)", border: "1px solid rgba(178,69,47,.25)",
          borderRadius: "var(--radius-md)", padding: "12px 16px",
          fontSize: 14, color: "var(--color-error)", lineHeight: 1.5,
          marginBottom: 16, textAlign: "center",
        }}>
          Límite mensual alcanzado. Tus aplicaciones se reanudan el próximo mes.
        </div>
      )}

      {/* Card stack — peek card behind */}
      <div style={{ position: "relative", height: 520 }}>

        {/* Behind card */}
        {cards[1] && (
          <div style={{
            position: "absolute", inset: 0,
            transform: "scale(0.95) translateY(12px)",
            transformOrigin: "bottom center",
            borderRadius: "var(--radius-lg)",
            background: "var(--color-surface-alt)",
            border: "1px solid var(--color-surface)",
            pointerEvents: "none",
          }} />
        )}

        {/* Top card */}
        <div
          ref={cardRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={() => { startRef.current = null; setDragging(null); }}
          style={{
            position: "absolute", inset: 0,
            background: "var(--color-surface-alt)",
            borderRadius: "var(--radius-lg)",
            border: "1px solid var(--color-surface)",
            boxShadow: "0 8px 32px rgba(46,34,24,.18), 0 2px 8px rgba(46,34,24,.1)",
            transform: dragging
              ? `translate(${dragging.dx}px, ${dragging.dy * 0.3}px) rotate(${rotation}deg)`
              : "none",
            transition: dragging ? "none" : "transform 300ms cubic-bezier(.34,1.56,.64,1)",
            cursor: "grab",
            userSelect: "none",
            touchAction: "none",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Apply indicator */}
          <div style={{
            position: "absolute", top: 20, left: 20, zIndex: 10,
            opacity: applyOpacity,
            background: "var(--color-success)",
            color: "#fff", fontSize: 13, fontWeight: 700,
            padding: "6px 14px", borderRadius: 100,
            border: "2px solid #fff",
            transform: `rotate(-${rotation * 0.5}deg)`,
            transition: "opacity 60ms",
          }}>
            APLICAR ✓
          </div>

          {/* Skip indicator */}
          <div style={{
            position: "absolute", top: 20, right: 20, zIndex: 10,
            opacity: skipOpacity,
            background: "var(--color-error)",
            color: "#fff", fontSize: 13, fontWeight: 700,
            padding: "6px 14px", borderRadius: 100,
            border: "2px solid #fff",
            transform: `rotate(${rotation * 0.5}deg)`,
            transition: "opacity 60ms",
          }}>
            OMITIR ✕
          </div>

          {/* Card header */}
          <div style={{ padding: "24px 22px 18px", borderBottom: "1px solid var(--color-surface)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
              <span className="chip chip-accent">{top.startup.stage}</span>
              {top.startup.location && (
                <span style={{ fontSize: 12, color: "var(--color-ink-muted)" }}>📍 {top.startup.location}</span>
              )}
            </div>
            <h2 className="font-display" style={{
              fontSize: 22, fontWeight: 700, color: "var(--color-ink)",
              letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 4,
            }}>
              {top.startup.name}
            </h2>
            <p style={{ fontSize: 13, color: "var(--color-ink-muted)", lineHeight: 1.5 }}>
              {top.startup.description}
            </p>
          </div>

          {/* Position info */}
          <div style={{ padding: "18px 22px", borderBottom: "1px solid var(--color-surface)", flex: 1, overflow: "hidden" }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--color-ink-muted)", marginBottom: 6 }}>
              Posición abierta
            </p>
            <p className="font-display" style={{ fontSize: 20, fontWeight: 700, color: "var(--color-ink)", letterSpacing: "-0.01em", marginBottom: 8 }}>
              {top.title}
            </p>
            <p style={{ fontSize: 14, color: "var(--color-ink-soft)", lineHeight: 1.6, marginBottom: 12 }}>
              {top.description}
            </p>

            {/* Tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {top.remote && <span className="chip chip-muted">Remoto</span>}
              {top.compensation && <span className="chip chip-muted">{top.compensation}</span>}
              {top.timeCommitment && <span className="chip chip-muted">{top.timeCommitment}</span>}
              {(top.skills as string[]).slice(0, 3).map((s) => (
                <span key={s} className="chip chip-muted">{s}</span>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div style={{ padding: "16px 22px", display: "flex", gap: 12 }}>
            <button
              onClick={() => handleSkip(top)}
              style={{
                flex: 1, padding: "14px 0",
                background: "var(--color-surface)",
                border: "1.5px solid var(--color-surface)",
                borderRadius: "var(--radius-md)",
                color: "var(--color-ink-muted)",
                fontSize: 22, cursor: "pointer",
                fontFamily: "var(--font-body)",
                transition: "border-color 150ms, background 150ms",
              }}
            >
              ✕
            </button>
            <button
              onClick={() => handleApply(top)}
              style={{
                flex: 2, padding: "14px 0",
                background: "var(--color-accent)",
                border: "none",
                borderRadius: "var(--radius-md)",
                color: "#fff",
                fontSize: 15, fontWeight: 700,
                cursor: "pointer",
                fontFamily: "var(--font-body)",
                boxShadow: "var(--shadow-cta)",
                transition: "opacity 150ms",
              }}
            >
              Aplicar →
            </button>
          </div>
        </div>
      </div>

      {/* Counter */}
      <p style={{ textAlign: "center", fontSize: 13, color: "var(--color-ink-muted)", marginTop: 16 }}>
        {cards.length} posicion{cards.length !== 1 ? "es" : ""} por ver
      </p>

      {/* Hint */}
      <p style={{ textAlign: "center", fontSize: 12, color: "var(--color-ink-muted)", marginTop: 6, opacity: 0.6 }}>
        Desliza → para aplicar · ← para omitir
      </p>
    </div>
  );
}
