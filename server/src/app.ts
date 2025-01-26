import express from 'express';
import { extractAuthInfoMiddleware } from './middlewares/extract-session.middleware';
import userRoutes from './routes/user.routes';
import { errorHandler } from './utils/errors.utils';
import { DataSource } from 'typeorm';
import { pinoLogger } from './utils/logger';
import authRoutes from './routes/auth.routes';
import { httpLogger } from './middlewares/http-logger.middleware';
const logger = pinoLogger.child({ context: 'build-app' });

export function buildApp({ dataSource }: { dataSource: DataSource }) {
  dataSource
    .initialize()
    .then(() => {
      logger.info('Database initialized');
    })
    .catch((err) => {
      logger.error(err, 'Failed to initialize database');
      process.exit(1);
    });
  const app = express();

  app.use(httpLogger);

  app.get('/health', (_, res) => {
    res.status(200).send('OK');
  });

  app.use(extractAuthInfoMiddleware);

  app.use('/user', userRoutes);
  app.use('/auth', authRoutes);

  app.use('*', errorHandler);
  return app;
}
