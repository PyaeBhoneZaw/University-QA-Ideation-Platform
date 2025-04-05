import type { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors.utils';

export function checkBlockedUser(resource: 'comments' | 'ideas') {
  return async function (req: Request, res: Response, next: NextFunction) {
    const user = req.user;

    if (!user || user.isBlocked) {
      next(
        new AppError(
          `User is blocked and cannot create/update further ${resource}`,
          403,
        ),
      );
      return;
    }
    next();
  };
}
