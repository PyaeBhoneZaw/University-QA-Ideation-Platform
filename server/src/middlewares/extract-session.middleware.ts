import type { Request, Response, NextFunction } from 'express';
import { findSessionByToken } from '../services/auth.service';
import { pinoLogger } from '../utils/logger';

const logger = pinoLogger.child({ context: 'extract-auth-info' });

export async function extractAuthInfo(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  logger.info({ message: 'extracting auth info' });
  const sessionId = req.cookies.session;
  console.log({ sessionId, message: 'from auth session middleware' });
  if (sessionId) {
    const session = await findSessionByToken(sessionId);
    if (session) {
      req.user = session.user;
      req.session = session;
    }
  }
  next();
}
