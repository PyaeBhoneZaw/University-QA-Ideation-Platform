import type { Request, Response, NextFunction } from 'express';
import { findSessionByToken } from '../services/auth.service';
import { pinoLogger } from '../utils/logger';

const logger = pinoLogger.child({ context: 'extract-auth-info' });

export async function extractAuthInfo(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const sessionId = req.cookies.session;
  if (sessionId) {
    logger.info({ sessionId });
    const session = await findSessionByToken(sessionId);
    logger.info({ session });
    if (session) {
      req.user = session.user;
      req.session = session;
    }
  }
  next();
}
