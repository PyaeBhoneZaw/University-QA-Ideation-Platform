import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors.utils';
import { can, type Permission } from '../utils/auth.utils';

export const authorize = (permissions: Permission | Permission[]) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (process.env.APP_ENV === 'testing') {
      next();
      return;
    }
    if (!req.user) {
      next(new AppError('Unauthorized', 401));
      return;
    }
    const hasPermission = can(req.user, permissions);

    if (!hasPermission) {
      next(new AppError('Forbbiden', 403));
      return;
    }
    next();
  };
};
