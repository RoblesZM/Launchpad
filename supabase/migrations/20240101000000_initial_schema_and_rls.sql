-- ============================================================
-- Enums
-- ============================================================
CREATE TYPE subscription_type AS ENUM ('normal', 'premium');
CREATE TYPE swipe_direction AS ENUM ('apply', 'skip');

-- ============================================================
-- Tables
-- ============================================================

CREATE TABLE profiles (
  user_id       UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  skills        JSONB NOT NULL DEFAULT '[]',
  experience_years INT NOT NULL DEFAULT 0,
  onboarding_answers JSONB,
  attitude_score INT CHECK (attitude_score BETWEEN 0 AND 100),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE subscriptions (
  user_id   UUID PRIMARY KEY REFERENCES profiles(user_id) ON DELETE CASCADE,
  type      subscription_type NOT NULL DEFAULT 'normal',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE quotas (
  user_id           UUID PRIMARY KEY REFERENCES profiles(user_id) ON DELETE CASCADE,
  applications_used INT NOT NULL DEFAULT 0,
  monthly_limit     INT NOT NULL DEFAULT 10,
  period_start      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE startups (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id    UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  name        TEXT NOT NULL,
  description TEXT NOT NULL,
  stage       TEXT NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE positions (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  startup_id  UUID NOT NULL REFERENCES startups(id) ON DELETE CASCADE,
  title       TEXT NOT NULL,
  description TEXT NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_positions_startup_id ON positions(startup_id);

CREATE TABLE swipes (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES profiles(user_id) ON DELETE CASCADE,
  position_id UUID NOT NULL REFERENCES positions(id) ON DELETE CASCADE,
  direction   swipe_direction NOT NULL,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, position_id)
);
CREATE INDEX idx_swipes_user_id ON swipes(user_id);

CREATE TABLE applications (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES profiles(user_id) ON DELETE CASCADE,
  position_id UUID NOT NULL REFERENCES positions(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX idx_applications_user_id ON applications(user_id);
CREATE INDEX idx_applications_position_id ON applications(position_id);

-- ============================================================
-- updated_at trigger
-- ============================================================
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

CREATE TRIGGER trg_profiles_updated_at    BEFORE UPDATE ON profiles    FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER trg_subscriptions_updated_at BEFORE UPDATE ON subscriptions FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER trg_quotas_updated_at      BEFORE UPDATE ON quotas      FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER trg_startups_updated_at    BEFORE UPDATE ON startups    FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER trg_positions_updated_at   BEFORE UPDATE ON positions   FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- ============================================================
-- Row Level Security — deny-by-default on every table
-- ============================================================
ALTER TABLE profiles      ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotas        ENABLE ROW LEVEL SECURITY;
ALTER TABLE startups      ENABLE ROW LEVEL SECURITY;
ALTER TABLE positions     ENABLE ROW LEVEL SECURITY;
ALTER TABLE swipes        ENABLE ROW LEVEL SECURITY;
ALTER TABLE applications  ENABLE ROW LEVEL SECURITY;

-- profiles: own row only
CREATE POLICY "profiles: select own"  ON profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "profiles: insert own"  ON profiles FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "profiles: update own"  ON profiles FOR UPDATE USING (auth.uid() = user_id);

-- subscriptions: own row only
CREATE POLICY "subscriptions: select own" ON subscriptions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "subscriptions: insert own" ON subscriptions FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "subscriptions: update own" ON subscriptions FOR UPDATE USING (auth.uid() = user_id);

-- quotas: own row only
CREATE POLICY "quotas: select own" ON quotas FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "quotas: insert own" ON quotas FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "quotas: update own" ON quotas FOR UPDATE USING (auth.uid() = user_id);

-- startups: all authenticated users can read; owner can write
CREATE POLICY "startups: select authenticated" ON startups FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "startups: insert owner"         ON startups FOR INSERT WITH CHECK (auth.uid() = owner_id OR owner_id IS NULL);
CREATE POLICY "startups: update owner"         ON startups FOR UPDATE USING (auth.uid() = owner_id);

-- positions: all authenticated users can read
CREATE POLICY "positions: select authenticated" ON positions FOR SELECT USING (auth.role() = 'authenticated');

-- swipes: own rows only
CREATE POLICY "swipes: select own" ON swipes FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "swipes: insert own" ON swipes FOR INSERT WITH CHECK (auth.uid() = user_id);

-- applications: own rows only
CREATE POLICY "applications: select own" ON applications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "applications: insert own" ON applications FOR INSERT WITH CHECK (auth.uid() = user_id);
