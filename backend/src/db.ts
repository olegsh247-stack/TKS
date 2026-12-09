import { Pool, type PoolClient } from "pg";
import type { AppConfig } from "./config.js";

export class UnauthorizedError extends Error {
  constructor(message = "Authentication required") {
    super(message);
    this.name = "UnauthorizedError";
  }
}

export function createPool(config: AppConfig): Pool {
  return new Pool({
    connectionString: config.databaseUrl,
    max: config.databasePoolMax,
    connectionTimeoutMillis: config.databaseConnectionTimeoutMs,
    application_name: "tks-api",
    statement_timeout: 10_000,
    query_timeout: 12_000,
    idle_in_transaction_session_timeout: 15_000
  });
}

/**
 * Opens a transaction, switches to the least-privilege capability role, and
 * installs the subject verified by the JWT layer as a transaction-local claim.
 * Never call this with an unverified HTTP header/body value.
 */
export async function withUserContext<T>(
  pool: Pool,
  verifiedSubject: string,
  work: (client: PoolClient, userId: string) => Promise<T>
): Promise<T> {
  const client = await pool.connect();
  let transactionOpen = false;
  try {
    await client.query("BEGIN");
    transactionOpen = true;
    await client.query("SET LOCAL ROLE tks_runtime");
    await client.query("SELECT set_config('request.jwt.claim.sub', $1, true)", [verifiedSubject]);

    const identity = await client.query<{ user_id: string | null }>(
      "SELECT tks_current_user_id()::text AS user_id"
    );
    const userId = identity.rows[0]?.user_id;
    if (!userId) throw new UnauthorizedError("Account is inactive or not provisioned in TKS");

    const result = await work(client, userId);
    await client.query("COMMIT");
    transactionOpen = false;
    return result;
  } catch (error) {
    if (transactionOpen) {
      try { await client.query("ROLLBACK"); } catch { /* preserve original failure */ }
    }
    throw error;
  } finally {
    client.release();
  }
}

export async function closePool(pool: Pool): Promise<void> {
  await pool.end();
}
