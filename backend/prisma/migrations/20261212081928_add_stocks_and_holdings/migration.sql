-- AlterEnum
ALTER TYPE "cashXType" ADD VALUE 'IPO_BUY';

-- CreateTable
CREATE TABLE "Stock" (
    "id" TEXT NOT NULL,
    "symbol" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "sector" TEXT NOT NULL,
    "ipoPrice" BIGINT NOT NULL,
    "lastPrice" BIGINT NOT NULL,
    "totalVolume" INTEGER NOT NULL,
    "ipoSharesRemaining" INTEGER NOT NULL,
    "idActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Stock_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Holding" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "stockId" TEXT NOT NULL,
    "available" INTEGER NOT NULL DEFAULT 0,
    "locked" INTEGER NOT NULL DEFAULT 0,
    "avgBuyPrice" BIGINT NOT NULL DEFAULT 0,

    CONSTRAINT "Holding_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Stock_symbol_key" ON "Stock"("symbol");

-- CreateIndex
CREATE INDEX "Holding_userId_idx" ON "Holding"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Holding_userId_stockId_key" ON "Holding"("userId", "stockId");

-- AddForeignKey
ALTER TABLE "Holding" ADD CONSTRAINT "Holding_stockId_fkey" FOREIGN KEY ("stockId") REFERENCES "Stock"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Holding" ADD CONSTRAINT "Holding_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Defense-in-depth constraints: never allow negative cash, negative shares, or invalid supply
ALTER TABLE "Wallet"
  ADD CONSTRAINT "wallet_non_negative_balances"
  CHECK ("available" >= 0 AND "locked" >= 0);

ALTER TABLE "Holding"
  ADD CONSTRAINT "holding_non_negative_shares"
  CHECK ("available" >= 0 AND "locked" >= 0 AND "avgBuyPrice" >= 0);

ALTER TABLE "Stock"
  ADD CONSTRAINT "stock_valid_supply"
  CHECK (
    "ipoPrice" > 0
    AND "lastPrice" > 0
    AND "totalVolume" > 0
    AND "ipoSharesRemaining" >= 0
    AND "ipoSharesRemaining" <= "totalVolume"
  );
