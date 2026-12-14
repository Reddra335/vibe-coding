function parsePort(value: string | undefined, fallback: number): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

export const env = {
  PORT: parsePort(Bun.env.PORT, 3000),
  DB_HOST: Bun.env.DB_HOST ?? 'localhost',
  DB_PORT: parsePort(Bun.env.DB_PORT, 3306),
  DB_USER: Bun.env.DB_USER ?? 'root',
  DB_PASSWORD: Bun.env.DB_PASSWORD ?? '',
  DB_NAME: Bun.env.DB_NAME ?? 'belajar_vibe',
  DATABASE_URL: Bun.env.DATABASE_URL ?? '',
} as const;
