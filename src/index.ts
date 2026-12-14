import { Elysia } from 'elysia';
import { env } from './config/env';
import { healthRoutes } from './routes/health';

export const app = new Elysia()
  .get('/', () => ({
    name: 'vibe-coding',
    status: 'running',
  }))
  .use(healthRoutes);

if (import.meta.main) {
  app.listen(env.PORT);
  console.log(`Server running at http://localhost:${app.server?.port ?? env.PORT}`);
}
