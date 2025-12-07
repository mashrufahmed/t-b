// src/middlewares/isAuthenticated.ts
import type { NextFunction, Request, Response } from 'express';

export const isOrganizer = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const user = req.auth?.user;
  if (user && user.role !== 'organizer') {
    next(new Error('Access Denied'));
    return;
  }
  next();
};
