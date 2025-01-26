import type { NextFunction, Request, Response } from 'express';
import pino from 'pino';
import { pinoLogger } from './logger';

export class AppError extends Error {
  statusCode: number;

  constructor(message: string, statusCode: number) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const logger = pinoLogger.child({ context: 'errorHandler' });
  if (err instanceof AppError) {
    if (err.statusCode >= 500) {
      logger.error(err, 'AppError with statusCode >= 500');
    }
    res.status(err.statusCode).json({
      message: err.message,
      success: false,
    });
    return;
  }
  logger.error(err, 'Unknown error');
  res.status(500).json({
    message: 'Internal server error',
    success: false,
  });
};
