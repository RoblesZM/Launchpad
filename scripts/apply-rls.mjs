import postgres from "postgres";
import * as dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, "../.env") });

const sql = postgres(process.env.DIRECT_URL, { ssl: "require", max: 1 });

// [table, policyName, statement]
const policies = [
  ["profiles", "profiles: select own", `CREATE POLICY "profiles: select own" ON profiles FOR SELECT USING (auth.uid() = user_id)`],
  ["profiles", "profiles: insert own", `CREATE POLICY "profiles: insert own" ON profiles FOR INSERT WITH CHECK (auth.uid() = user_id)`],
  ["profiles", "profiles: update own", `CREATE POLICY "profiles: update own" ON profiles FOR UPDATE USING (auth.uid() = user_id)`],
  ["subscriptions", "subscriptions: select own", `CREATE POLICY "subscriptions: select own" ON subscriptions FOR SELECT USING (auth.uid() = user_id)`],
  ["subscriptions", "subscriptions: insert own", `CREATE POLICY "subscriptions: insert own" ON subscriptions FOR INSERT WITH CHECK (auth.uid() = user_id)`],
  ["subscriptions", "subscriptions: update own", `CREATE POLICY "subscriptions: update own" ON subscriptions FOR UPDATE USING (auth.uid() = user_id)`],
  ["quotas", "quotas: select own", `CREATE POLICY "quotas: select own" ON quotas FOR SELECT USING (auth.uid() = user_id)`],
  ["quotas", "quotas: insert own", `CREATE POLICY "quotas: insert own" ON quotas FOR INSERT WITH CHECK (auth.uid() = user_id)`],
  ["quotas", "quotas: update own", `CREATE POLICY "quotas: update own" ON quotas FOR UPDATE USING (auth.uid() = user_id)`],
  ["startups", "startups: select authenticated", `CREATE POLICY "startups: select authenticated" ON startups FOR SELECT USING (auth.role() = 'authenticated')`],
  ["positions", "positions: select authenticated", `CREATE POLICY "positions: select authenticated" ON positions FOR SELECT USING (auth.role() = 'authenticated')`],
  ["swipes", "swipes: select own", `CREATE POLICY "swipes: select own" ON swipes FOR SELECT USING (auth.uid() = user_id)`],
  ["swipes", "swipes: insert own", `CREATE POLICY "swipes: insert own" ON swipes FOR INSERT WITH CHECK (auth.uid() = user_id)`],
  ["applications", "applications: select own", `CREATE POLICY "applications: select own" ON applications FOR SELECT USING (auth.uid() = user_id)`],
  ["applications", "applications: insert own", `CREATE POLICY "applications: insert own" ON applications FOR INSERT WITH CHECK (auth.uid() = user_id)`],
];

// Enable RLS on all tables first
for (const table of ["profiles","subscriptions","quotas","startups","positions","swipes","applications"]) {
  await sql.unsafe(`ALTER TABLE ${table} ENABLE ROW LEVEL SECURITY`);
  console.log(`✓ RLS enabled: ${table}`);
}

// Drop + recreate each policy for idempotency
for (const [table, name, stmt] of policies) {
  await sql.unsafe(`DROP POLICY IF EXISTS "${name}" ON ${table}`);
  await sql.unsafe(stmt);
  console.log(`✓ policy: ${name}`);
}

await sql.end();
console.log("\nRLS done.");
