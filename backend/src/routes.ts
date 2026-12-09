import type { FastifyInstance, FastifyRequest } from "fastify";
import type { Pool } from "pg";
import { z } from "zod";
import { createAuthVerifier } from "./auth.js";
import type { AppConfig } from "./config.js";
import { decodeCursor, encodeCursor } from "./cursor.js";
import { UnauthorizedError, withUserContext } from "./db.js";

const historyQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(25),
  cursor: z.string().optional()
});

function authSubject(request: FastifyRequest): string {
  if (!request.auth?.subject) throw new UnauthorizedError();
  return request.auth.subject;
}

export async function registerRoutes(app: FastifyInstance, pool: Pool, config: AppConfig): Promise<void> {
  const requireAuth = createAuthVerifier(config);

  app.get("/health/live", async () => ({ status: "ok" }));

  app.get("/health/ready", async (_request, reply) => {
    try {
      await pool.query("SELECT 1");
      return { status: "ready", database: "reachable" };
    } catch {
      return reply.code(503).send({ status: "not_ready", database: "unreachable" });
    }
  });

  app.get("/v1/me", { preHandler: requireAuth }, async (request) => {
    return withUserContext(pool, authSubject(request), async (client, userId) => {
      const result = await client.query<{ id: string; email: string; role_code: string }>(
        "SELECT id::text, email::text, role_code FROM users WHERE id = $1",
        [userId]
      );
      const user = result.rows[0];
      if (!user) throw new UnauthorizedError();
      return { id: user.id, email: user.email, role: user.role_code };
    });
  });

  app.get("/v1/calculations", { preHandler: requireAuth }, async (request, reply) => {
    const parsed = historyQuerySchema.safeParse(request.query);
    if (!parsed.success) {
      return reply.code(400).send({ error: "invalid_query", details: parsed.error.flatten() });
    }
    const { limit, cursor } = parsed.data;
    let decoded: ReturnType<typeof decodeCursor> | undefined;
    if (cursor) {
      try { decoded = decodeCursor(cursor); }
      catch { return reply.code(400).send({ error: "invalid_cursor" }); }
    }

    return withUserContext(pool, authSubject(request), async (client) => {
      const values: unknown[] = [];
      let where = "";
      if (decoded) {
        values.push(decoded.createdAt, decoded.id);
        where = "WHERE (created_at, id) < ($1::timestamptz, $2::uuid)";
      }
      values.push(limit + 1);
      const result = await client.query<{
        id: string;
        status: string;
        created_at: Date;
        latest_version_no: number;
      }>(
        `SELECT id::text, status::text, created_at, latest_version_no
         FROM calculations
         ${where}
         ORDER BY created_at DESC, id DESC
         LIMIT $${values.length}`,
        values
      );
      const hasMore = result.rows.length > limit;
      const rows = hasMore ? result.rows.slice(0, limit) : result.rows;
      const last = rows.at(-1);
      return {
        items: rows.map((row) => ({
          id: row.id,
          status: row.status,
          createdAt: row.created_at.toISOString(),
          latestVersion: row.latest_version_no
        })),
        nextCursor: hasMore && last
          ? encodeCursor({ createdAt: last.created_at.toISOString(), id: last.id })
          : null
      };
    });
  });
}
