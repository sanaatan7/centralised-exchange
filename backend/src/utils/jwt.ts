import jwt from "jsonwebtoken";
import type { CookieOptions, Response } from "express";
import { config } from "../../config/config";

export const AUTH_COOKIE_NAME = "token";
const TOKEN_EXPIRY_MS = 7 * 24 * 60 * 60 * 1000;

interface TokenPayload {
  userId: string;
}
export const signAuthToken = (userId: string): string => {
  return jwt.sign({ userId }, config.JWT_SECRET, { expiresIn: "7d" });
};

export const verifyAuthToken = (token: string): TokenPayload => {
  const decoded = jwt.verify(token, config.JWT_SECRET);
  if (
    typeof decoded !== "object" ||
    decoded === null ||
    typeof decoded.userId !== "string"
  ) {
    throw new Error("Invalid token payload");
  }
  return { userId: decoded.userId };
};

const baseCookieOptions: CookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: config.NODE_ENV === "production",
  path: "/",
};

export const setAuthCookie = (res: Response, token: string): void => {
  res.cookie(AUTH_COOKIE_NAME, token, {
    ...baseCookieOptions,
    maxAge: TOKEN_EXPIRY_MS,
  });
};

export const clearAuthCookie = (res: Response): void => {
  res.clearCookie(AUTH_COOKIE_NAME, baseCookieOptions);
};
