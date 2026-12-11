import type { Request, Response } from "express";
import {
  getCurrentUser,
  loginUser,
  registerUser,
} from "../services/auth.service";
import { clearAuthCookie, setAuthCookie } from "../utils/jwt";

export const register = async (req: Request, res: Response) => {
  const result = await registerUser(req.body);
  setAuthCookie(res, result.token);

  res.status(201).json({
    success: true,
    data: result,
  });
};

export const login = async (req: Request, res: Response) => {
  const result = await loginUser(req.body);
  setAuthCookie(res, result.token);
  res.status(200).json({
    success: true,
    data: result,
  });
};
export const logout = async (_req: Request, res: Response) => {
  clearAuthCookie(res);

  res.status(200).json({
    success: true,
    data: { message: "Logged out successfully" },
  });
};

export const me = async (req: Request, res: Response) => {
  const result = await getCurrentUser(req.userId!);

  res.status(200).json({
    success: true,
    data: result,
  });
};
