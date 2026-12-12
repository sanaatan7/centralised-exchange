import type { Request, Response } from "express";
import * as walletServices from "../services/wallet.service";
import { transactionsQuerySchema } from "../schemas/wallet.schema";

export const getWallet = async (req: Request, res: Response) => {
  const wallet = await walletServices.getWallet(req.userId!);
  res.status(200).json({
    success: true,
    data: { wallet },
  });
};

export const deposit = async (req: Request, res: Response) => {
  const result = await walletServices.depositFunds(
    req.userId!,
    req.body.amount,
  );
  res.status(200).json({
    success: true,
    data: { result },
  });
};

export const withdraw = async (req: Request, res: Response) => {
  const result = await walletServices.withdrawfunds(
    req.userId!,
    req.body.amount,
  );
  res.status(200).json({
    success: true,
    data: { result },
  });
};

export const getTransactionHistory = async (req: Request, res: Response) => {
  const query = transactionsQuerySchema.parse(req.query);
  const result = await walletServices.getTransactions(req.userId!, query);
  res.status(200).json({
    success: true,
    data: { result },
  });
};
