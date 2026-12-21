import Fastify, { type FastifyInstance } from "fastify";
import type { Pool } from "pg";
import type { AppConfig } from "./config.js";
import { UnauthorizedError } from "./db.js";
import { registerRoutes } from "./routes.js";

export async function buildApp(config: AppConfig, pool: Pool): Promise<FastifyInstance> {
  const app = Fastify({
    logger: {
      level: config.logLevel,
      redact: {
        paths: ["req.headers.authorization", "req.headers.cookie"],
        censor: "[REDACTED]"
      }
    },
    requestIdHeader: "x-request-id",
    disableRequestLogging: false
  });

  app.decorateRequest("auth", null);

  app.setErrorHandler((error, request, reply) => {
    if (error instanceof UnauthorizedError) {
      return reply.code(401).send({ error: "unauthorized", message: error.message });
    }
    request.log.error({ err: error }, "Unhandled request error");
    return reply.code(500).send({ error: "internal_server_error", requestId: request.id });
  });

  await registerRoutes(app, pool, config);
  return app;
}
