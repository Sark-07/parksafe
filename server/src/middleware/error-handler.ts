import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors';
import { sendError } from '../utils/response';
import { logger } from '../utils/logger';
import { config } from '../config';

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  // Handle AppError (operational errors)
  if (err instanceof AppError) {
    sendError(res, err.statusCode, err.code, err.message);
    return;
  }

  // Handle Prisma known errors
  if (err.constructor.name === 'PrismaClientKnownRequestError') {
    const prismaErr = err as any;
    switch (prismaErr.code) {
      case 'P2002':
        sendError(res, 409, 'UNIQUE_VIOLATION', `A record with this ${prismaErr.meta?.target?.join(', ')} already exists`);
        return;
      case 'P2025':
        sendError(res, 404, 'NOT_FOUND', 'Record not found');
        return;
      default:
        sendError(res, 400, 'DATABASE_ERROR', 'Database operation failed');
        return;
    }
  }

  // Handle Zod validation errors
  if (err.constructor.name === 'ZodError') {
    const zodErr = err as any;
    sendError(res, 400, 'VALIDATION_ERROR', 'Invalid request data', zodErr.errors);
    return;
  }

  // Handle unexpected errors
  logger.error('Unhandled error:', err);

  sendError(
    res,
    500,
    'INTERNAL_ERROR',
    config.isDev ? err.message : 'An unexpected error occurred'
  );
}
