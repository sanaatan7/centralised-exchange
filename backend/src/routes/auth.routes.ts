import { Router } from "express";
import { validateBody } from "../middlewares/validate";
import { loginSchema, registerSchema } from "../schemas/auth.schema";
import { login, logout, me, register } from "../controllers/auth.controller";
import { requireAuth } from "../middlewares/requireAuth";

export const authRouter = Router();

authRouter.post("/register", validateBody(registerSchema), register);
authRouter.post("/login", validateBody(loginSchema), login);
authRouter.post("/logout", logout);
authRouter.get("/me", requireAuth, me);
