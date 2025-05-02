import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors.utils';

export const authenticate = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  if (process.env.APP_ENV === 'testing') {
    next();
    return;
  }
  if (!req.user) {
    return next(new AppError('Unauthorized', 401));
  }

  if (req.user.isDisabled) {
    return next(new AppError('User is disabled', 403));
  }

  if (req.session!.expiredAt < new Date()) {
    return next(new AppError('Session expired', 401));
  }
  next();
};
