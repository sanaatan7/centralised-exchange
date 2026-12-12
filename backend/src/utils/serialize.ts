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

interface StockLike {
  id: string;
  symbol: string;
  name: string;
  sector: string;
  ipoPrice: bigint;
  lastPrice: bigint;
  totalVolume: number;
  ipoSharesRemaining: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export const serializeStock = (stock: StockLike) => {
  return {
    id: stock.id,
    symbol: stock.symbol,
    name: stock.name,
    sector: stock.sector,
    ipoPrice: stock.ipoPrice.toString(),
    lastPrice: stock.lastPrice.toString(),
    totalVolume: stock.totalVolume,
    ipoSharesRemaining: stock.ipoSharesRemaining,
    isActive: stock.isActive,
    updatedAt: stock.updatedAt.toISOString(),
  };
};

interface HoldingWithStockLike {
  id: string;
  available: number;
  locked: number;
  avgBuyPrice: bigint;
  updatedAt: Date;
  stock: {
    id: string;
    symbol: string;
    name: string;
    sector: string;
    lastPrice: bigint;
  };
}

export const serializeHolding = (holding: HoldingWithStockLike) => {
  const totalQuantity = holding.available + holding.locked;
  const qtyBig = BigInt(totalQuantity);
  const investedValue = holding.avgBuyPrice * qtyBig;
  const currentValue = holding.stock.lastPrice * qtyBig;
  const unrealizedPnl = currentValue - investedValue;
  const unrealizedPnlPercentage =
    investedValue == 0n
      ? 0
      : Math.round((Number(unrealizedPnl) / Number(investedValue)) * 10000);
  return {
    id: holding.id,
    stockId: holding.stock.id,
    symbol: holding.stock.symbol,
    name: holding.stock.name,
    sector: holding.stock.sector,
    available: holding.available,
    locked: holding.locked,
    totalQuantity,
    avgBuyPrice: holding.avgBuyPrice.toString(),
    lastPrice: holding.stock.lastPrice.toString(),
    investedValue: investedValue.toString(),
    currentValue: currentValue.toString(),
    unrealizedPnl: unrealizedPnl.toString(),
    unrealizedPnlPercent: unrealizedPnlPercentage,
    updatedAt: holding.updatedAt.toISOString(),
  };
};
