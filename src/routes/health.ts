import { Elysia } from 'elysia';
import { checkDatabaseConnection } from '../db';

export const healthRoutes = new Elysia({ prefix: '/health' }).get('/', async ({ set }) => {
  const isDbConnected = await checkDatabaseConnection();

  if (!isDbConnected) {
    set.status = 503;
    return {
      status: 'error',
      database: 'disconnected',
    };
  }

  return {
    status: 'ok',
    database: 'connected',
  };
});
