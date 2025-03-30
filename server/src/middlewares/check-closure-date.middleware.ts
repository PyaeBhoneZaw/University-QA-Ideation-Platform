import { assertAndReturnAcademicYear } from '../utils/academic-year.utils';
import type { Request, Response, NextFunction } from 'express';

type CheckClosureDateMiddlewareArg = {
  dateType?: 'closureDate' | 'finalDate';
  error?: string;
};

export const checkClosureDate = ({
  dateType = 'closureDate',
  error = 'The operations are closed for this academic year',
}: CheckClosureDateMiddlewareArg) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const academicYear = await assertAndReturnAcademicYear();
    const date = new Date(academicYear[dateType]);
    const currentDate = new Date();
    if (currentDate > date) {
      res.status(400).send({
        success: false,
        message: error,
        result: null,
      });
      return;
    }
    next();
  };
};
