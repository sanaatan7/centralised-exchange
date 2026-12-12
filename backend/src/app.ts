import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { errorHandler } from "./middlewares/errorHandler";
import { config } from "../config/config";
import { prisma } from "./lib/prisma";
import { authRouter } from "./routes/auth.routes";
import { walletRouter } from "./routes/wallet.routes";

export const app = express();
app.use(express.json());
app.use(
  cors({
    origin: config.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(cookieParser());
app.get("/api/health", async (_req, res) => {
  await prisma.$queryRaw`SELECT 1`;
  res.json({
    success: true,
    data: {
      status: "ok",
      database: "connected",
      timeStamp: new Date().toISOString(),
    },
  });
});

app.use("/api/auth", authRouter);
app.use("/api/wallet", walletRouter);
app.use(errorHandler);
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    error: { code: "NOT_FOUND", message: "Route not found" },
  });
});
