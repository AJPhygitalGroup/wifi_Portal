-- ============================================
-- WIFI PORTAL - SUPABASE SCHEMA
-- ============================================
-- Ejecuta esto en Supabase → SQL Editor → New Query
-- ============================================

-- Tabla principal: cada login de WiFi se registra aquí
CREATE TABLE IF NOT EXISTS wifi_visits (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  email TEXT,
  full_name TEXT,
  avatar_url TEXT,
  provider TEXT DEFAULT 'unknown',        -- google, facebook
  user_agent TEXT,                          -- device info
  visit_number INT DEFAULT 1,              -- se incrementa automáticamente
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Índices para queries rápidas
CREATE INDEX idx_wifi_visits_email ON wifi_visits(email);
CREATE INDEX idx_wifi_visits_created ON wifi_visits(created_at DESC);
CREATE INDEX idx_wifi_visits_user ON wifi_visits(user_id);

-- Vista: resumen por cliente (para dashboard)
CREATE OR REPLACE VIEW wifi_customers AS
SELECT
  email,
  full_name,
  avatar_url,
  provider,
  COUNT(*) AS total_visits,
  MIN(created_at) AS first_visit,
  MAX(created_at) AS last_visit,
  CASE
    WHEN COUNT(*) = 1 THEN 'new'
    WHEN COUNT(*) BETWEEN 2 AND 5 THEN 'returning'
    ELSE 'loyal'
  END AS segment
FROM wifi_visits
WHERE email IS NOT NULL
GROUP BY email, full_name, avatar_url, provider;

-- Función: auto-incrementar visit_number por email
CREATE OR REPLACE FUNCTION set_visit_number()
RETURNS TRIGGER AS $$
BEGIN
  NEW.visit_number := COALESCE(
    (SELECT MAX(visit_number) + 1
     FROM wifi_visits
     WHERE email = NEW.email),
    1
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_visit_number
  BEFORE INSERT ON wifi_visits
  FOR EACH ROW
  EXECUTE FUNCTION set_visit_number();

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================
ALTER TABLE wifi_visits ENABLE ROW LEVEL SECURITY;

-- Los usuarios autenticados pueden insertar sus propias visitas
CREATE POLICY "Users can insert own visits"
  ON wifi_visits
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Solo el service role puede leer todo (para dashboard/n8n)
CREATE POLICY "Service role can read all"
  ON wifi_visits
  FOR SELECT
  TO service_role
  USING (true);

-- Los usuarios pueden ver sus propias visitas
CREATE POLICY "Users can view own visits"
  ON wifi_visits
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- ============================================
-- NOTA: Configura los OAuth providers en
-- Supabase Dashboard → Authentication → Providers
-- 1. Google: necesitas Client ID + Secret de Google Cloud Console
-- 2. Facebook: necesitas App ID + Secret de Meta Developer Portal
-- ============================================
