interface WalletLike {
  id: string;
  available: bigint;
  locked: bigint;
  updatedAt: Date;
}

export const serializedWallet = (wallet: WalletLike) => {
  return {
    id: wallet.id,
    avaiable: wallet.available.toString(),
    locked: wallet.locked.toString(),
    total: (wallet.available + wallet.locked).toString(),
    updatedAt: wallet.updatedAt.toISOString(),
  };
};
