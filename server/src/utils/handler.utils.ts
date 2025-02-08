import { Request, Response, NextFunction } from 'express';
import { AppError } from './errors.utils';
import { pinoLogger } from './logger';

export const handler = (
  cb: (req: Request, res: Response, next: NextFunction) => Promise<void> | void,
) => {
  const logger = pinoLogger.child({ context: 'handler' });
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await cb(req, res, next);
    } catch (error) {
      if (error instanceof AppError) {
        logger.debug(error);
        res.status(error.statusCode).json({
          success: false,
          message: error.message,
          statusCode: error.statusCode,
        });
        return;
      }
      logger.error(error, 'Unknown error occured while executing handler');
      res.status(500).json({
        success: false,
        message: 'Internal Server Error',
        statusCode: 500,
      });
    }
  };
};
