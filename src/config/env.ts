const parsedPort = Number(Bun.env.PORT ?? 3000);

export const env = {
  PORT: Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 3000,
  DATABASE_URL: Bun.env.DATABASE_URL ?? '',
} as const;
