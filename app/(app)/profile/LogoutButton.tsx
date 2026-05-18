"use client";

import { createBrowserClient } from "@supabase/ssr";
import { useRouter } from "next/navigation";

export function LogoutButton() {
  const router = useRouter();
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      style={{
        fontSize: 13, fontWeight: 600,
        color: "var(--color-ink-muted)",
        background: "none", border: "none",
        cursor: "pointer", padding: "6px 12px",
        borderRadius: "var(--radius-sm)",
        fontFamily: "var(--font-body)",
        transition: "color 150ms, background 150ms",
      }}
    >
      Salir →
    </button>
  );
}
