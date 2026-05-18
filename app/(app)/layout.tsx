import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { BottomNav } from "./BottomNav";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = createSupabaseServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100svh", background: "var(--color-bg)" }}>
      <main style={{ flex: 1, paddingBottom: 72 }}>
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
