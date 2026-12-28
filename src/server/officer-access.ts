import type { Pool, PoolClient } from "pg";
import { PlatformError } from "./errors";

export async function hasOfficerRole(db: Pool | PoolClient, userId: string): Promise<boolean> {
  const { rows } = await db.query<{ is_officer: boolean }>(
    "SELECT EXISTS (SELECT 1 FROM officers WHERE user_id = $1) AS is_officer",
    [userId],
  );
  return rows[0]?.is_officer === true;
}

export async function requireOfficerRole(db: Pool | PoolClient, userId: string): Promise<void> {
  if (!await hasOfficerRole(db, userId)) {
    throw new PlatformError("FORBIDDEN", "Officer access is required.", 403);
  }
}
