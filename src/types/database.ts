export type DatabaseRow = Record<string, unknown>;

export interface ProfileRow extends DatabaseRow {
  id: string;
}

export interface OrderRow extends DatabaseRow {
  id: string;
}

export interface PointsTransactionRow extends DatabaseRow {
  id: string;
}

export interface OfferRow extends DatabaseRow {
  id: string;
}

export type OrderStatus =
  | "NEW"
  | "ACCEPTED"
  | "PROCESSING"
  | "READY"
  | "COMPLETED"
  | "REJECTED";

export function pickFirstString(
  row: DatabaseRow,
  keys: string[],
  fallback = ""
): string {
  for (const key of keys) {
    const val = row[key];
    if (typeof val === "string" && val.trim().length > 0) {
      return val.trim();
    }
  }
  return fallback;
}

export function pickFirstNumber(
  row: DatabaseRow,
  keys: string[],
  fallback = 0
): number {
  for (const key of keys) {
    const val = row[key];
    if (typeof val === "number" && Number.isFinite(val)) {
      return val;
    }
    if (typeof val === "string" && val.trim().length > 0 && !Number.isNaN(Number(val))) {
      return Number(val);
    }
  }
  return fallback;
}

export function pickOptionalBoolean(row: DatabaseRow, keys: string[]): boolean | null {
  for (const key of keys) {
    const val = row[key];
    if (typeof val === "boolean") {
      return val;
    }
  }
  return null;
}
