import 'dotenv/config';

import express from 'express';
import { extractAuthInfoMiddleware } from './middlewares/extract-session.middleware';
import userRoutes from './routes/user.routes';
import { errorHandler } from './utils/errors.utils';
import { DataSource } from 'typeorm';
import { pinoLogger } from './utils/logger';
import authRoutes from './routes/auth.routes';
import { httpLogger } from './middlewares/http-logger.middleware';
import cookieParser from 'cookie-parser';
import { userRepository } from './repositories/user.repository';
import { departmentRepository } from './repositories/department.repository';
import { hashPassword } from './utils/auth.utils';
import { ROLES } from './constants/role.constants';
import cors from 'cors';
const logger = pinoLogger.child({ context: 'build-app' });

export function buildApp({ dataSource }: { dataSource: DataSource }) {
  dataSource
    .initialize()
    .then(async () => {
      logger.info('Database initialized');
      const userCount = await userRepository.count();
      if (userCount === 0) {
        const department = departmentRepository.create({
          name: 'Engineering',
        });
        const { id } = await departmentRepository.save(department);
        const admin = userRepository.create({
          email: 'admin@example.com',
          fullname: 'Admin',
          department: {
            id,
          },
          password: await hashPassword('admin123'),
          phone: '1234567890',
          role: ROLES.ADMIN,
        });
        await userRepository.save(admin);
        logger.info('Admin user created');
      }
    })
    .catch((err) => {
      logger.error(err, 'Failed to initialize database');
      process.exit(1);
    });
  const app = express();

  app.use(express.json());
  app.use(cookieParser());
  app.use(extractAuthInfoMiddleware);
  app.use(httpLogger);
  app.use(
    cors({
      origin: [
        // hardcoded for demo purposes
        'http://localhost:3000',
        'http://localhost:5173',
      ],
    }),
  );

  app.get('/health', (_, res) => {
    res.status(200).send('OK');
  });

  app.use('/user', userRoutes);
  app.use('/auth', authRoutes);

  app.use('*', errorHandler);
  return app;
}
