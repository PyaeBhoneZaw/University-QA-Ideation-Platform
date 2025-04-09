import 'dotenv/config';

import express from 'express';
import { extractAuthInfo } from './middlewares/extract-session.middleware';
import userRoutes from './routes/user.routes';
import { errorHandler } from './utils/errors.utils';
// import { pinoLogger } from './utils/logger';
import authRoutes from './routes/auth.routes';
import { httpLogger } from './middlewares/http-logger.middleware';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import departmentRoutes from './routes/department.routes';
import categoryRoutes from './routes/category.routes';
import ideaRoutes from './routes/idea.routes';
import termsAndConditionsRoutes from './routes/terms-and-conditions.routes';
import commentRoutes from './routes/comment.routes';
import academicYearRoutes from './routes/academic-year.routes';
import reportRoutes from './routes/report.routes';
import reportedIdeasRoutes from './routes/reported-ideas.routes';
import qaCoordinatorRoutes from './routes/report-qa-coordinator.routes';

export function buildApp() {
  const app = express();

  app.use(
    cors({
      origin: [
        // hardcoded for demo purposes
        'http://localhost:3000',
        'http://localhost:5173',
        ...(process.env.FRONTEND_URLS ?
          process.env.FRONTEND_URLS.split(' ')
        : []),
      ],
      credentials: true,
    }),
  );
  app.use(express.json());
  app.use(cookieParser());
  app.use(extractAuthInfo);
  app.use(httpLogger);

  app.get('/health', (_, res) => {
    res.status(200).send('OK');
  });

  app.use('/user', userRoutes);
  app.use('/auth', authRoutes);
  app.use('/department', departmentRoutes);
  app.use('/categories', categoryRoutes);
  app.use('/ideas', ideaRoutes);
  app.use('/terms-and-conditions', termsAndConditionsRoutes);
  app.use('/comment', commentRoutes);
  app.use('/academic-years', academicYearRoutes);
  app.use('/reports', reportRoutes);
  app.use('/reported-ideas', reportedIdeasRoutes);
  app.use('/reports', qaCoordinatorRoutes)

  app.use('*', errorHandler);
  return app;
}
