import type {
  Request as extractAuthInfo,
  Response,
  NextFunction,
} from 'express';
import { findSessionByToken } from '../services/auth.service';

export const extractAuthInfoMiddleware = async (
  req: extractAuthInfo,
  res: Response,
  next: NextFunction,
) => {
  const sessionId = req.cookies.sessionId;
  if (sessionId) {
    const session = await findSessionByToken(sessionId);
    if (session) {
      req.user = session.user;
      req.session = session;
    }
  }
  next();
};
