import { prisma } from "../lib/prisma";
import { AppError } from "../utils/AppError";
import { serializedWallet } from "../utils/serialize";

export const getWallet = async (userId: string) => {
  const wallet = await prisma.wallet.findUnique({
    where: { userId },
  });
  if (!wallet) {
    throw new AppError(404, "Wallet not found", "WALLET NOT FOUND");
  }
  return serializedWallet(wallet);
};
