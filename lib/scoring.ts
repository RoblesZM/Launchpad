// Pure scoring function — §5
// All inputs normalized to 0–100 before weighting.
// Returns integer 0–100.
export function computeAttitudeScore({
  experienceYears,
  initiative,
  clarity,
}: {
  experienceYears: number; // 0–20+
  initiative: number;      // Likert 1–5
  clarity: number;         // Likert 1–5
}): number {
  const expN = (Math.min(experienceYears, 10) / 10) * 100;
  const initN = (initiative / 5) * 100;
  const clarN = (clarity / 5) * 100;
  return Math.round(expN * 0.4 + initN * 0.3 + clarN * 0.3);
}
