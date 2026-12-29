export type Config = { port: number };

export function loadConfig(env: Record<string, string | undefined>): Config {
  const rawPort = env.PORT?.trim();

  if (!rawPort) {
    throw new Error("PORT is missing or blank. Add a line like PORT=3000 to your .env file.");
  }

  const port = Number(rawPort);

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`PORT must be a whole number from 1 to 65535, but it is "${rawPort}".`);
  }

  return { port };
}
