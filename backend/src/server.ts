import { buildApp } from "./app.js";
import { loadConfig } from "./config.js";
import { closePool, createPool } from "./db.js";

const config = loadConfig();
const pool = createPool(config);
const app = await buildApp(config, pool);

let shuttingDown = false;
async function shutdown(signal: string): Promise<void> {
  if (shuttingDown) return;
  shuttingDown = true;
  app.log.info({ signal }, "Shutting down TKS API");
  try {
    await app.close();
    await closePool(pool);
    process.exitCode = 0;
  } catch (error) {
    app.log.error({ err: error }, "Graceful shutdown failed");
    process.exitCode = 1;
  }
}

process.once("SIGINT", () => void shutdown("SIGINT"));
process.once("SIGTERM", () => void shutdown("SIGTERM"));

try {
  await app.listen({ host: config.host, port: config.port });
} catch (error) {
  app.log.error({ err: error }, "TKS API failed to start");
  await closePool(pool);
  process.exitCode = 1;
}
