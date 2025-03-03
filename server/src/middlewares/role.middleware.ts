import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors.utils';

export const checkRole = (allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const userRole = req.user?.role;
      
      if (!userRole || !allowedRoles.includes(userRole)) {
        throw new AppError('You do not have permission to perform this action', 403);
      }
      
      next();
    } catch (error) {
      next(error);
    }
  };
}; 