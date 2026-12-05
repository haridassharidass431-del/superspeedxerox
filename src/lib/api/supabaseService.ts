import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import {
  AdminAdjustPointsParams,
  OfferRow,
  OrderRow,
  PointsTransactionRow,
  ProfileRow,
} from "@/types/database";

function requireSupabase() {
  if (!supabase || !isSupabaseConfigured) {
    throw new Error(
      "Supabase is not configured yet. Please add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to .env.local."
    );
  }
  return supabase;
}

/* ============================================================================
 * PUBLIC API (Compatible with existing tables only)
 * ============================================================================ */

/**
 * Fetches offers from the existing `offers` table without assuming unverified
 * filter/sort column names. Inactive rows (if marked by `active` or `is_active`)
 * are filtered client-side.
 */
export async function fetchPublicOffers(): Promise<OfferRow[]> {
  const client = requireSupabase();
  const { data, error } = await client.from("offers").select("*");
  if (error) throw new Error(error.message);

  const rows = (data ?? []) as OfferRow[];
  return rows.filter((row) => {
    if (typeof row.active === "boolean" && !row.active) return false;
    if (typeof row.is_active === "boolean" && !row.is_active) return false;
    return true;
  });
}

/* ============================================================================
 * ADMIN AUTH & ROLE VERIFICATION (Uses `admin_roles.role_name`)
 * ============================================================================ */

export async function checkUserIsActiveAdmin(userId: string): Promise<boolean> {
  const client = requireSupabase();
  const { data, error } = await client
    .from("admin_roles")
    .select("*")
    .eq("user_id", userId);

  if (error || !data) return false;

  const rows = data as Array<Record<string, unknown>>;
  return rows.some((row) => {
    const roleName =
      typeof row.role_name === "string" ? row.role_name.trim().toLowerCase() : "";
    const isAdminRole =
      roleName === "admin" ||
      roleName === "super_admin" ||
      roleName === "owner" ||
      roleName.includes("admin");

    const notInactive =
      (row.is_active === undefined || row.is_active === true) &&
      (row.active === undefined || row.active === true);

    return isAdminRole && notInactive;
  });
}

/* ============================================================================
 * ADMIN READS & VERIFIED RPCs (Existing tables only — no invented columns)
 * ============================================================================ */

export async function adminFetchProfiles(): Promise<ProfileRow[]> {
  const client = requireSupabase();
  const { data, error } = await client.from("profiles").select("*");
  if (error) throw new Error(error.message);
  return (data ?? []) as ProfileRow[];
}

export async function adminFetchOrders(): Promise<OrderRow[]> {
  const client = requireSupabase();
  const { data, error } = await client.from("orders").select("*");
  if (error) throw new Error(error.message);
  return (data ?? []) as OrderRow[];
}

export async function adminFetchPointsTransactions(): Promise<PointsTransactionRow[]> {
  const client = requireSupabase();
  const { data, error } = await client.from("points_transactions").select("*");
  if (error) throw new Error(error.message);
  return (data ?? []) as PointsTransactionRow[];
}

export async function adminFetchAllOffers(): Promise<OfferRow[]> {
  const client = requireSupabase();
  const { data, error } = await client.from("offers").select("*");
  if (error) throw new Error(error.message);
  return (data ?? []) as OfferRow[];
}

/**
 * Calls the verified existing `admin_adjust_points` database RPC using its
 * exact parameter signature: p_delta, p_idempotency_key, p_notes, p_reason, p_student_id.
 */
export async function adminAdjustStudentPoints(params: AdminAdjustPointsParams) {
  const client = requireSupabase();
  const { data, error } = await client.rpc("admin_adjust_points", {
    p_delta: params.p_delta,
    p_idempotency_key: params.p_idempotency_key,
    p_notes: params.p_notes,
    p_reason: params.p_reason,
    p_student_id: params.p_student_id,
  });

  if (error) throw new Error(error.message);
  return data;
}
