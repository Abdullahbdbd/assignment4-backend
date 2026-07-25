import { NextFunction, Request, Response } from "express";

export const verifyToken = () => {
  return (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    next();
  };
};

export const authorizeRole = (...roles: string[]) => {
  return (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    next();
  };
};