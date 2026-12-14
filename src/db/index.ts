import { sql } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import { env } from '../config/env';
import * as schema from './schema';

function createDbClient() {
  if (!env.DATABASE_URL) {
    return null;
  }

  const pool = mysql.createPool(env.DATABASE_URL);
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
    throw new Error('DATABASE_URL environment variable is not configured');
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
