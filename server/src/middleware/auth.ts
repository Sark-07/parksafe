import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { config } from '../config';
import { errors } from '../utils/errors';
import { prisma } from '../config/database';
import { UserRole } from '@prisma/client';

// Extend Express Request to include authenticated user
declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        phone: string;
        role: UserRole;
      };
    }
  }
}

interface JwtPayload {
  sub: string;
  phone: string;
  role: UserRole;
  iat: number;
  exp: number;
}

/**
 * Middleware to authenticate requests via JWT Bearer token.
 */
export function authenticate(req: Request, _res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    throw errors.unauthorized('Missing or invalid authorization header');
  }

  const token = authHeader.split(' ')[1];

  try {
    const payload = jwt.verify(token, config.jwt.secret) as JwtPayload;

    req.user = {
      id: payload.sub,
      phone: payload.phone,
      role: payload.role,
    };

    next();
  } catch (err) {
    if (err instanceof jwt.TokenExpiredError) {
      throw errors.unauthorized('Token expired');
    }
    throw errors.unauthorized('Invalid token');
  }
}

/**
 * Middleware factory to authorize requests based on user roles.
 */
export function authorize(...roles: UserRole[]) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      throw errors.unauthorized();
    }

    if (!roles.includes(req.user.role)) {
      throw errors.forbidden('You do not have permission to access this resource');
    }

    next();
  };
}
