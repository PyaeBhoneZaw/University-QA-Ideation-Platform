import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors.utils';

export const authenticate = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  if (!req.user) {
    next(new AppError('Unauthorized', 401));
  }
  next();
};
