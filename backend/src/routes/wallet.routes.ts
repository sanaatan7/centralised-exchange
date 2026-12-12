import { Router } from "express";
import { requireAuth } from "../middlewares/requireAuth";
import * as walletControllers from "../controllers/wallet.controller";
import { validateBody } from "../middlewares/validate";
import { cashTransferSchema } from "../schemas/wallet.schema";

export const walletRouter = Router();

walletRouter.use(requireAuth);

walletRouter.get("/", walletControllers.getWallet);
walletRouter.post(
  "/deposit",
  validateBody(cashTransferSchema),
  walletControllers.deposit,
);
walletRouter.post(
  "/withdraw",
  validateBody(cashTransferSchema),
  walletControllers.withdraw,
);
walletRouter.get("/transactions", walletControllers.getTransactionHistory);
