import type { NextFunction, Request, Response } from "express";
import { AUTH_COOKIE_NAME, verifyAuthToken } from "../utils/jwt";
import { AppError } from "../utils/AppError";

const extractToken = (req: Request): string | null => {
  const cookieToken = req.cookies?.[AUTH_COOKIE_NAME];
  if (typeof cookieToken === "string" && cookieToken.length > 0) {
    return cookieToken;
  }

  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const bearearToken = authHeader.slice(7).trim();
    if (bearearToken.length > 0) return bearearToken;
  }
  return null;
};

export const requireAuth = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const token = extractToken(req);
  if (!token) {
    throw new AppError(401, "UNSUTHORIZED", "Authentication required");
  }
  try {
    const payload = verifyAuthToken(token);
    req.userId = payload.userId;
    next();
  } catch {
    throw new AppError(
      401,
      "INVALID_TOKEN",
      "Session expired or invalid token",
    );
  }
};
