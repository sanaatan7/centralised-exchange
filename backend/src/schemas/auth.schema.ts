import z from "zod";
import { email } from "zod/mini";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be atlest 2 character").max(60),
  email: z.email("Valid email is required"),
  password: z
    .string()
    .min(8, "Password must be at leasrt 8 character")
    .max(72, "Password is too long"),
});

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(1, "Passwrod is required"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
