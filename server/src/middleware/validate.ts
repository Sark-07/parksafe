import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
import { sendError } from '../utils/response';

type ValidationTarget = 'body' | 'query' | 'params';

/**
 * Middleware factory that validates request data against a Zod schema.
 * Replaces the validated target with the parsed (and potentially transformed) data.
 */
export function validate(schema: ZodSchema, target: ValidationTarget = 'body') {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[target]);

    if (!result.success) {
      const errors = result.error.errors.map((e) => ({
        field: e.path.join('.'),
        message: e.message,
      }));

      sendError(res, 400, 'VALIDATION_ERROR', 'Invalid request data', errors);
      return;
    }

    // Replace with parsed data (coerced types, defaults applied)
    (req as any)[target] = result.data;
    next();
  };
}
