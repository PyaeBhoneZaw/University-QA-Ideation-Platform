import type { NextFunction, Request, Response } from 'express';
import { pinoLogger } from '../utils/logger';

const logger = pinoLogger.child({ context: 'http' });

export function httpLogger(req: Request, res: Response, next: NextFunction) {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info({
      method: req.method,
      url: req.url,
      status: res.statusCode,
      durationMs: duration,
    });
  });
  next();
}
