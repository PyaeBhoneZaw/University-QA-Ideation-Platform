import { Request, Response, NextFunction } from 'express';
import { UnauthorizedError } from '../errors/auth.errors';

export const checkRole = (allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user?.role;
    if (!userRole || !allowedRoles.includes(userRole)) {
      throw new UnauthorizedError('You do not have permission to perform this action');
    }
    next();
  };
}; 