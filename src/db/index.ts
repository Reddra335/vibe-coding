import { sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { env } from '../config/env';
import * as schema from './schema';

function createPool() {
  if (env.DATABASE_URL) {
    return mysql.createPool(env.DATABASE_URL);
  }

  if (!env.DB_NAME) {
    return null;
  }

  return mysql.createPool({
    host: env.DB_HOST,
    port: env.DB_PORT,
    user: env.DB_USER,
    password: env.DB_PASSWORD,
    database: env.DB_NAME,
  });
}

function createDbClient() {
  const pool = createPool();
  if (!pool) {
    return null;
  }

  const db = drizzle({
    client: pool,
    schema,
    mode: 'default',
  });

  return { pool, db };
}

const client = createDbClient();

export const pool = client?.pool ?? null;

export function getDb() {
  if (!client) {
    throw new Error('Database configuration is missing (set DB_HOST/DB_NAME or DATABASE_URL)');
  }
  return client.db;
}

export async function checkDatabaseConnection(): Promise<boolean> {
  if (!client) {
    return false;
  }

  try {
    await client.db.execute(sql`SELECT 1`);
    return true;
  } catch {
    return false;
  }
}
