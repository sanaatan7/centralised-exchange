import { prisma } from "../lib/prisma";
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
