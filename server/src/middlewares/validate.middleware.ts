import type { NextFunction, Request, Response } from 'express';
import { ZodSchema } from 'zod';

type PayloadType = 'body' | 'query' | 'params';

export const validate = (t: PayloadType, schema: ZodSchema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req[t]);
    if (!result.success) {
      console.log({
        t,
        data: result.data,
      });
      const formattedErrors = result.error.flatten().fieldErrors;
      res.status(422).json({
        success: false,
        errors: formattedErrors,
        message: result.error.errors[0]?.message,
      });
      return;
    }
    req[t] = result.data;
    next();
  };
};
