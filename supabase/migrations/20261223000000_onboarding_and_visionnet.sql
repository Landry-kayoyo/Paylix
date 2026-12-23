-- Migration additive : support de l'onboarding autonome des établissements et attribution VisionNet.
-- Aucune instruction destructive : utilise uniquement ADD COLUMN IF NOT EXISTS.

ALTER TABLE public.tenants
  ADD COLUMN IF NOT EXISTS commercial_name TEXT,
  ADD COLUMN IF NOT EXISTS school_type TEXT,
  ADD COLUMN IF NOT EXISTS city TEXT,
  ADD COLUMN IF NOT EXISTS province TEXT,
  ADD COLUMN IF NOT EXISTS country TEXT DEFAULT 'RDC',
  ADD COLUMN IF NOT EXISTS default_currency TEXT DEFAULT 'USD',
  ADD COLUMN IF NOT EXISTS default_language TEXT DEFAULT 'fr',
  ADD COLUMN IF NOT EXISTS timezone TEXT DEFAULT 'Africa/Kinshasa',
  ADD COLUMN IF NOT EXISTS onboarding_status TEXT DEFAULT 'completed',
  ADD COLUMN IF NOT EXISTS onboarding_step INTEGER DEFAULT 6,
  ADD COLUMN IF NOT EXISTS onboarding_data JSONB DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS vn_ref TEXT,
  ADD COLUMN IF NOT EXISTS vn_visitor_id TEXT;

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS vn_ref TEXT,
  ADD COLUMN IF NOT EXISTS vn_visitor_id TEXT;
