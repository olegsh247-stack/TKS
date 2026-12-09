import { createRemoteJWKSet, jwtVerify, type JWTPayload } from "jose";
import type { FastifyReply, FastifyRequest } from "fastify";
import type { AppConfig } from "./config.js";

export type AuthContext = { subject: string; claims: JWTPayload };

declare module "fastify" {
  interface FastifyRequest {
    auth: AuthContext | null;
  }
}

export function createAuthVerifier(config: AppConfig) {
  const jwks = createRemoteJWKSet(new URL(config.authJwksUrl));
  return async function requireAuth(request: FastifyRequest, reply: FastifyReply): Promise<void> {
    const header = request.headers.authorization;
    if (!header?.startsWith("Bearer ")) {
      await reply.code(401).send({ error: "unauthorized", message: "Bearer token required" });
      return;
    }
    const token = header.slice("Bearer ".length).trim();
    if (!token) {
      await reply.code(401).send({ error: "unauthorized", message: "Bearer token required" });
      return;
    }
    try {
      const { payload } = await jwtVerify(token, jwks, {
        issuer: config.authIssuer,
        audience: config.authAudience,
        algorithms: ["RS256", "ES256", "EdDSA"]
      });
      if (typeof payload.sub !== "string" || payload.sub.length === 0) {
        await reply.code(401).send({ error: "unauthorized", message: "Token subject is missing" });
        return;
      }
      request.auth = { subject: payload.sub, claims: payload };
    } catch {
      await reply.code(401).send({ error: "unauthorized", message: "Token is invalid or expired" });
    }
  };
}
