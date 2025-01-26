import { Request, Response, NextFunction } from 'express';
import { AppError } from './errors.utils';
import { pinoLogger } from './logger';

export const handler = (
  cb: (req: Request, res: Response, next: NextFunction) => Promise<void> | void,
) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await cb(req, res, next);
    } catch (error) {
      if (error instanceof AppError) {
        res
          .status(error.statusCode)
          .json({ success: false, message: error.message });
        return;
      }
      pinoLogger.error(error, 'Unknown error occured while executing handler');
      res
        .status(500)
        .json({ success: false, message: 'Internal Server Error' });
    }
  };
};
