// src/middlewares/isAuthenticated.ts
import type { NextFunction, Request, Response } from 'express';
import { verifyToken } from '../lib/generateJWT.js';
import { UnauthorizedError } from './globalErrorHandler.js';

import type { JwtPayload } from 'jsonwebtoken';

type Payload = JwtPayload & {
  id: string;
  email: string;
  role: string;
};

export const isAuthenticated = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let token = req.headers['authorization']?.split(' ')[1];

  if (!token) {
    next(new UnauthorizedError());
  }
  const decodedValue = verifyToken(token as string) as Payload;

  if (!decodedValue) {
    next(new UnauthorizedError());
  }
  req.auth = {
    user: {
      id: decodedValue.id,
      email: decodedValue.email,
      role: decodedValue.role,
    },
  };

  next();
};
