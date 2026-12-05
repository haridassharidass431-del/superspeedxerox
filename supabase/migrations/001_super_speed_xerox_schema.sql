-- ============================================================================
-- SUPER SPEED XEROX – PHASE 2 NON-DESTRUCTIVE SCHEMA & RLS MIGRATION
-- ============================================================================
-- Rules followed:
-- - Idempotent & non-destructive (uses IF NOT EXISTS, OR REPLACE, DO NOTHING)
-- - Does NOT drop tables or overwrite existing data
-- - Does NOT insert fake production data or hardcoded admin accounts
-- - Enforces Row Level Security (RLS) on all tables and private storage
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- 1. Helper Trigger Function for updated_at
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- ----------------------------------------------------------------------------
-- 2. Table: profiles
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  email TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_profiles_updated_at ON public.profiles;
CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 3. Table: admin_roles (Single source of truth for Admin authorization)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.admin_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('admin')),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_admin_roles_user_id ON public.admin_roles(user_id);

-- Security-definer helper used by RLS policies & RPCs
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_roles ar
    WHERE ar.user_id = auth.uid()
      AND ar.role = 'admin'
      AND ar.is_active = true
  );
$$;

-- ----------------------------------------------------------------------------
-- 4. Table: students (Private columns protected; public read via RPC only)
-- ----------------------------------------------------------------------------
CREATE SEQUENCE IF NOT EXISTS public.student_membership_seq START WITH 1;

CREATE OR REPLACE FUNCTION public.assign_student_membership_id()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  IF NEW.membership_id IS NULL OR char_length(trim(NEW.membership_id)) = 0 THEN
    NEW.membership_id := 'SSX-STD-' || lpad(nextval('public.student_membership_seq')::text, 4, '0');
  END IF;
  RETURN NEW;
END;
$$;

CREATE TABLE IF NOT EXISTS public.students (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  membership_id TEXT NOT NULL UNIQUE,
  student_name TEXT NOT NULL CHECK (char_length(trim(student_name)) >= 2),
  college_name TEXT NOT NULL CHECK (char_length(trim(college_name)) >= 2),
  village TEXT NOT NULL CHECK (char_length(trim(village)) >= 2),
  register_number TEXT NOT NULL CHECK (char_length(trim(register_number)) >= 2),
  mobile_number TEXT,
  course TEXT,
  department TEXT,
  year_of_study TEXT,
  membership_type TEXT NOT NULL DEFAULT 'STUDENT MEMBERSHIP',
  points INTEGER NOT NULL DEFAULT 0 CHECK (points >= 0),
  status TEXT NOT NULL DEFAULT 'APPROVED' CHECK (status IN ('PENDING', 'APPROVED', 'HIDDEN')),
  published BOOLEAN NOT NULL DEFAULT true,
  private_document_path TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_students_leaderboard
  ON public.students(points DESC, student_name ASC)
  WHERE status = 'APPROVED' AND published = true;

CREATE INDEX IF NOT EXISTS idx_students_membership_id ON public.students(membership_id);

DROP TRIGGER IF EXISTS trg_students_assign_id ON public.students;
CREATE TRIGGER trg_students_assign_id
  BEFORE INSERT ON public.students
  FOR EACH ROW
  EXECUTE FUNCTION public.assign_student_membership_id();

DROP TRIGGER IF EXISTS trg_students_updated_at ON public.students;
CREATE TRIGGER trg_students_updated_at
  BEFORE UPDATE ON public.students
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 5. Table: membership_cards (Supports STUDENT, GENERAL, BUSINESS categories)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.membership_cards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL UNIQUE REFERENCES public.students(id) ON DELETE CASCADE,
  category_key TEXT NOT NULL DEFAULT 'STUDENT' CHECK (category_key IN ('STUDENT', 'GENERAL', 'BUSINESS')),
  card_title TEXT NOT NULL DEFAULT 'SUPER SPEED XEROX',
  card_heading TEXT NOT NULL DEFAULT 'STUDENT MEMBERSHIP',
  design_theme TEXT NOT NULL DEFAULT 'purple-gold' CHECK (design_theme IN ('purple-gold', 'navy-gold', 'emerald-gold')),
  qr_token UUID NOT NULL UNIQUE DEFAULT gen_random_uuid(),
  active BOOLEAN NOT NULL DEFAULT true,
  issued_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

DROP TRIGGER IF EXISTS trg_membership_cards_updated_at ON public.membership_cards;
CREATE TRIGGER trg_membership_cards_updated_at
  BEFORE UPDATE ON public.membership_cards
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

CREATE OR REPLACE FUNCTION public.auto_create_student_membership_card()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.membership_cards (
    student_id,
    category_key,
    card_title,
    card_heading,
    design_theme,
    active
  )
  VALUES (
    NEW.id,
    'STUDENT',
    'SUPER SPEED XEROX',
    'STUDENT MEMBERSHIP',
    'purple-gold',
    true
  )
  ON CONFLICT (student_id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_students_create_card ON public.students;
CREATE TRIGGER trg_students_create_card
  AFTER INSERT ON public.students
  FOR EACH ROW
  EXECUTE FUNCTION public.auto_create_student_membership_card();

-- ----------------------------------------------------------------------------
-- 6. Table: points_transactions (Immutable points audit ledger)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.points_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID NOT NULL REFERENCES public.students(id) ON DELETE CASCADE,
  points_change INTEGER NOT NULL CHECK (points_change <> 0),
  transaction_type TEXT NOT NULL CHECK (transaction_type IN ('ADD', 'DEDUCT', 'ADJUST')),
  previous_balance INTEGER NOT NULL CHECK (previous_balance >= 0),
  new_balance INTEGER NOT NULL CHECK (new_balance >= 0),
  reason TEXT NOT NULL CHECK (char_length(trim(reason)) >= 3),
  performed_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_points_transactions_student
  ON public.points_transactions(student_id, created_at DESC);

-- ----------------------------------------------------------------------------
-- 7. Table: xerox_orders
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.xerox_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_code TEXT NOT NULL UNIQUE,
  student_name TEXT NOT NULL CHECK (char_length(trim(student_name)) >= 2),
  college_name TEXT NOT NULL CHECK (char_length(trim(college_name)) >= 2),
  mobile_number TEXT NOT NULL CHECK (char_length(regexp_replace(mobile_number, '\D', '', 'g')) >= 10),
  service_type TEXT NOT NULL,
  pages_count INTEGER NOT NULL CHECK (pages_count >= 1),
  print_color TEXT NOT NULL DEFAULT 'bw' CHECK (print_color IN ('bw', 'colour')),
  print_side TEXT NOT NULL DEFAULT 'single' CHECK (print_side IN ('single', 'double')),
  binding_required BOOLEAN NOT NULL DEFAULT false,
  delivery_method TEXT NOT NULL DEFAULT 'pickup' CHECK (delivery_method IN ('pickup', 'delivery')),
  instructions TEXT,
  document_path TEXT,
  order_status TEXT NOT NULL DEFAULT 'NEW' CHECK (
    order_status IN ('NEW', 'ACCEPTED', 'PROCESSING', 'READY', 'COMPLETED', 'REJECTED')
  ),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_xerox_orders_status_created
  ON public.xerox_orders(order_status, created_at DESC);

DROP TRIGGER IF EXISTS trg_xerox_orders_updated_at ON public.xerox_orders;
CREATE TRIGGER trg_xerox_orders_updated_at
  BEFORE UPDATE ON public.xerox_orders
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 8. Table: offers
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.offers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL CHECK (char_length(trim(title)) >= 2),
  badge TEXT NOT NULL DEFAULT 'Student Offer',
  description TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'STUDENT_OFFER' CHECK (category IN ('STUDENT_OFFER', 'REWARD')),
  active BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_offers_active_sort ON public.offers(active, sort_order);

DROP TRIGGER IF EXISTS trg_offers_updated_at ON public.offers;
CREATE TRIGGER trg_offers_updated_at
  BEFORE UPDATE ON public.offers
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 9. Enable Row Level Security (RLS) on ALL tables
-- ----------------------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.membership_cards ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.points_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.xerox_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.offers ENABLE ROW LEVEL SECURITY;

-- profiles policies
DROP POLICY IF EXISTS "profiles_select_own_or_admin" ON public.profiles;
CREATE POLICY "profiles_select_own_or_admin"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id OR public.is_admin());

DROP POLICY IF EXISTS "profiles_update_own_or_admin" ON public.profiles;
CREATE POLICY "profiles_update_own_or_admin"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id OR public.is_admin())
  WITH CHECK (auth.uid() = id OR public.is_admin());

-- admin_roles policies (Read own active role or admin; NO client writes)
DROP POLICY IF EXISTS "admin_roles_select_own" ON public.admin_roles;
CREATE POLICY "admin_roles_select_own"
  ON public.admin_roles FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id OR public.is_admin());

-- students policies (STRICT: Admin ONLY — public uses secure RPCs below)
DROP POLICY IF EXISTS "students_admin_all" ON public.students;
CREATE POLICY "students_admin_all"
  ON public.students FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- membership_cards policies (Admin ONLY)
DROP POLICY IF EXISTS "membership_cards_admin_all" ON public.membership_cards;
CREATE POLICY "membership_cards_admin_all"
  ON public.membership_cards FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- points_transactions policies (Admin read only; writes via atomic RPC)
DROP POLICY IF EXISTS "points_transactions_admin_select" ON public.points_transactions;
CREATE POLICY "points_transactions_admin_select"
  ON public.points_transactions FOR SELECT
  TO authenticated
  USING (public.is_admin());

-- xerox_orders policies (Admin read/update/delete; public inserts via RPC)
DROP POLICY IF EXISTS "xerox_orders_admin_all" ON public.xerox_orders;
CREATE POLICY "xerox_orders_admin_all"
  ON public.xerox_orders FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- offers policies (Public reads active offers; Admin manages all)
DROP POLICY IF EXISTS "offers_public_read_active" ON public.offers;
CREATE POLICY "offers_public_read_active"
  ON public.offers FOR SELECT
  TO anon, authenticated
  USING (active = true OR public.is_admin());

DROP POLICY IF EXISTS "offers_admin_write" ON public.offers;
CREATE POLICY "offers_admin_write"
  ON public.offers FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- ----------------------------------------------------------------------------
-- 10. Public & Admin Secure RPC Functions
-- ----------------------------------------------------------------------------

-- Public Leaderboard RPC: strictly exposes ONLY rank, membership_id, student_name, membership_type, points
-- Never exposes register_number, mobile_number, village, private_document_path, or unpublished rows.
CREATE OR REPLACE FUNCTION public.get_public_student_leaderboard()
RETURNS TABLE (
  rank BIGINT,
  student_id TEXT,
  student_name TEXT,
  membership_type TEXT,
  points INTEGER
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    RANK() OVER (ORDER BY s.points DESC)::BIGINT AS rank,
    s.membership_id AS student_id,
    s.student_name,
    s.membership_type,
    s.points
  FROM public.students s
  WHERE s.status = 'APPROVED'
    AND s.published = true
  ORDER BY s.points DESC, s.student_name ASC;
$$;

GRANT EXECUTE ON FUNCTION public.get_public_student_leaderboard() TO anon, authenticated;

-- Public Search RPC: searches approved & published students by name or membership_id
CREATE OR REPLACE FUNCTION public.search_public_students(p_query TEXT)
RETURNS TABLE (
  rank BIGINT,
  student_id TEXT,
  student_name TEXT,
  membership_type TEXT,
  points INTEGER
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  WITH ranked AS (
    SELECT
      RANK() OVER (ORDER BY s.points DESC)::BIGINT AS rank,
      s.membership_id AS student_id,
      s.student_name,
      s.membership_type,
      s.points
    FROM public.students s
    WHERE s.status = 'APPROVED'
      AND s.published = true
  )
  SELECT r.rank, r.student_id, r.student_name, r.membership_type, r.points
  FROM ranked r
  WHERE char_length(trim(COALESCE(p_query, ''))) > 0
    AND (
      r.student_name ILIKE '%' || trim(p_query) || '%'
      OR r.student_id ILIKE '%' || trim(p_query) || '%'
    )
  ORDER BY r.rank ASC, r.student_name ASC;
$$;

GRANT EXECUTE ON FUNCTION public.search_public_students(TEXT) TO anon, authenticated;

-- Public Order Submission RPC: validates inputs, forces order_status = 'NEW', generates unique order_code
CREATE OR REPLACE FUNCTION public.submit_xerox_order(
  p_student_name TEXT,
  p_college_name TEXT,
  p_mobile_number TEXT,
  p_service_type TEXT,
  p_pages_count INTEGER,
  p_print_color TEXT,
  p_print_side TEXT,
  p_binding_required BOOLEAN,
  p_delivery_method TEXT,
  p_instructions TEXT DEFAULT NULL
)
RETURNS TABLE (
  order_code TEXT,
  order_status TEXT,
  created_at TIMESTAMPTZ
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_order_code TEXT;
  v_clean_mobile TEXT;
  v_row public.xerox_orders%ROWTYPE;
BEGIN
  v_clean_mobile := regexp_replace(COALESCE(p_mobile_number, ''), '\D', '', 'g');

  IF char_length(trim(COALESCE(p_student_name, ''))) < 2 THEN
    RAISE EXCEPTION 'Valid student name is required';
  END IF;

  IF char_length(trim(COALESCE(p_college_name, ''))) < 2 THEN
    RAISE EXCEPTION 'Valid college name is required';
  END IF;

  IF char_length(v_clean_mobile) < 10 THEN
    RAISE EXCEPTION 'Valid 10-digit mobile number is required';
  END IF;

  IF COALESCE(p_pages_count, 0) < 1 THEN
    RAISE EXCEPTION 'Number of pages must be at least 1';
  END IF;

  v_order_code := 'SSX-ORD-' || to_char(now(), 'YYMMDD') || '-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 6));

  INSERT INTO public.xerox_orders (
    order_code,
    student_name,
    college_name,
    mobile_number,
    service_type,
    pages_count,
    print_color,
    print_side,
    binding_required,
    delivery_method,
    instructions,
    order_status
  )
  VALUES (
    v_order_code,
    trim(p_student_name),
    trim(p_college_name),
    v_clean_mobile,
    trim(p_service_type),
    p_pages_count,
    p_print_color,
    p_print_side,
    COALESCE(p_binding_required, false),
    p_delivery_method,
    NULLIF(trim(COALESCE(p_instructions, '')), ''),
    'NEW'
  )
  RETURNING * INTO v_row;

  RETURN QUERY SELECT v_row.order_code, v_row.order_status, v_row.created_at;
END;
$$;

GRANT EXECUTE ON FUNCTION public.submit_xerox_order(
  TEXT, TEXT, TEXT, TEXT, INTEGER, TEXT, TEXT, BOOLEAN, TEXT, TEXT
) TO anon, authenticated;

-- Admin Atomic Points Adjustment RPC
CREATE OR REPLACE FUNCTION public.admin_adjust_points(
  p_student_id UUID,
  p_points_delta INTEGER,
  p_transaction_type TEXT,
  p_reason TEXT
)
RETURNS TABLE (
  student_id UUID,
  previous_balance INTEGER,
  new_balance INTEGER,
  transaction_id UUID
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_prev INTEGER;
  v_new INTEGER;
  v_tx_id UUID;
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Unauthorized: Admin access required';
  END IF;

  IF p_points_delta = 0 THEN
    RAISE EXCEPTION 'Points change cannot be zero';
  END IF;

  IF char_length(trim(COALESCE(p_reason, ''))) < 3 THEN
    RAISE EXCEPTION 'A reason (at least 3 characters) is required';
  END IF;

  IF p_transaction_type NOT IN ('ADD', 'DEDUCT', 'ADJUST') THEN
    RAISE EXCEPTION 'Invalid transaction type';
  END IF;

  SELECT points INTO v_prev
  FROM public.students
  WHERE id = p_student_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Student record not found';
  END IF;

  v_new := v_prev + p_points_delta;
  IF v_new < 0 THEN
    RAISE EXCEPTION 'Insufficient points: balance cannot become negative';
  END IF;

  UPDATE public.students
  SET points = v_new
  WHERE id = p_student_id;

  INSERT INTO public.points_transactions (
    student_id,
    points_change,
    transaction_type,
    previous_balance,
    new_balance,
    reason,
    performed_by
  )
  VALUES (
    p_student_id,
    p_points_delta,
    p_transaction_type,
    v_prev,
    v_new,
    trim(p_reason),
    auth.uid()
  )
  RETURNING id INTO v_tx_id;

  RETURN QUERY SELECT p_student_id, v_prev, v_new, v_tx_id;
END;
$$;

GRANT EXECUTE ON FUNCTION public.admin_adjust_points(UUID, INTEGER, TEXT, TEXT) TO authenticated;

-- ----------------------------------------------------------------------------
-- 11. Private Storage Bucket for Student ID Documents
-- ----------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public)
VALUES ('student-documents', 'student-documents', false)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "student_docs_admin_select" ON storage.objects;
CREATE POLICY "student_docs_admin_select"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'student-documents' AND public.is_admin());

DROP POLICY IF EXISTS "student_docs_admin_insert" ON storage.objects;
CREATE POLICY "student_docs_admin_insert"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'student-documents' AND public.is_admin());

DROP POLICY IF EXISTS "student_docs_admin_update" ON storage.objects;
CREATE POLICY "student_docs_admin_update"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'student-documents' AND public.is_admin())
  WITH CHECK (bucket_id = 'student-documents' AND public.is_admin());

DROP POLICY IF EXISTS "student_docs_admin_delete" ON storage.objects;
CREATE POLICY "student_docs_admin_delete"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'student-documents' AND public.is_admin());
