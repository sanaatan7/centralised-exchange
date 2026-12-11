import { prisma } from "../lib/prisma";
import type { TransactionsQuery } from "../schemas/wallet.schema";
import { AppError } from "../utils/AppError";
import { serializeCashTransaction, serializedWallet } from "../utils/serialize";

export const getWallet = async (userId: string) => {
  const wallet = await prisma.wallet.findUnique({
    where: { userId },
  });
  if (!wallet) {
    throw new AppError(404, "Wallet not found", "WALLET NOT FOUND");
  }
  return serializedWallet(wallet);
};

export const depositFunds = async (userId: string, amount: bigint) => {
  return prisma.$transaction(async (tx) => {
    const wallet = await tx.wallet.update({
      where: { userId },
      data: { available: { increment: amount } },
    });
    const transaction = await tx.cashTransaction.create({
      data: {
        walletId: wallet.id,
        type: "DEPOSIT",
        amount,
        balanceAfter: wallet.available,
      },
    });
    return {
      wallet: serializedWallet(wallet),
      transaction: serializeCashTransaction(transaction),
    };
  });
};

export const withdrawfunds = async (userId: string, amount: bigint) => {
  return prisma.$transaction(async (tx) => {
    const updated = await tx.wallet.updateMany({
      where: {
        userId,
        available: { gte: amount },
      },
      data: {
        available: { decrement: amount },
      },
    });
    if (updated.count === 0) {
      throw new AppError(
        400,
        "INSUFFICIENT_FUNDS",
        "Insufficient available balance",
      );
    }
    const wallet = await tx.wallet.findUniqueOrThrow({
      where: { userId },
    });
    const transaction = await tx.cashTransaction.create({
      data: {
        walletId: wallet.id,
        type: "WITHDRAWAL",
        amount,
        balanceAfter: wallet.available,
      },
    });
    return {
      wallet: serializedWallet(wallet),
      transaction: serializeCashTransaction(transaction),
    };
  });
};

export const getTransactions = async(userId: string,query: TransactionsQuery)