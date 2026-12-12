interface WalletLike {
  id: string;
  available: bigint;
  locked: bigint;
  updatedAt: Date;
}

interface cashtransactionLike {
  id: string;
  type: string;
  amount: bigint;
  balanceAfter: bigint;
  referenceId: string | null;
  createdAt: Date;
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

export const serializeCashTransaction = (tx: cashtransactionLike) => {
  return {
    id: tx.id,
    type: tx.type,
    amount: tx.amount.toString(),
    balanceAfter: tx.balanceAfter.toString(),
    createdAt: tx.createdAt.toISOString(),
  };
};
