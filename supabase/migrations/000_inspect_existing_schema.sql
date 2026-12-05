-- ============================================================================
-- READ-ONLY INSPECTION SCRIPT FOR EXISTING SUPABASE PROJECT
-- Safe to run in Supabase SQL Editor. Makes ZERO changes to your database.
-- ============================================================================

-- 1. Check existing tables in public schema
SELECT table_name, table_type
FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;

-- 2. Check existing columns for target tables (if any already exist)
SELECT table_name, column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name IN (
    'profiles',
    'admin_roles',
    'students',
    'membership_cards',
    'points_transactions',
    'xerox_orders',
    'offers'
  )
ORDER BY table_name, ordinal_position;

-- 3. Check existing Row Level Security (RLS) status & policies
SELECT schemaname, tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY tablename;

SELECT schemaname, tablename, policyname, permissive, roles, cmd
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- 4. Check existing custom functions in public schema
SELECT routine_name, routine_type, security_type
FROM information_schema.routines
WHERE routine_schema = 'public'
ORDER BY routine_name;

-- 5. Check existing storage buckets
SELECT id, name, public, created_at
FROM storage.buckets
ORDER BY name;

-- 6. Check existing admin_roles records (if admin_roles table already exists)
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_schema = 'public' AND table_name = 'admin_roles'
  ) THEN
    RAISE NOTICE 'admin_roles table already exists. Run SELECT * FROM public.admin_roles; separately to inspect rows.';
  ELSE
    RAISE NOTICE 'admin_roles table does NOT exist yet.';
  END IF;
END $$;
