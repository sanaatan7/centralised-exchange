import { prisma } from "../src/lib/prisma";

const INITIAL_STOCKS = [
  {
    symbol: "TATA",
    name: "Tata Motors Ltd",
    sector: "Automobile",
    ipoPrice: 95000n,
    totalVolume: 10000,
  },
  {
    symbol: "INFY",
    name: "Infosys Ltd",
    sector: "IT Services",
    ipoPrice: 150000n,
    totalVolume: 10000,
  },
  {
    symbol: "RELIANCE",
    name: "Reliance Industries Ltd",
    sector: "Energy & Telecom",
    ipoPrice: 280000n,
    totalVolume: 10000,
  },
  {
    symbol: "HDFC",
    name: "HDFC Bank Ltd",
    sector: "Banking",
    ipoPrice: 165000n,
    totalVolume: 10000,
  },
  {
    symbol: "ZOMATO",
    name: "Zomato Ltd",
    sector: "Consumer Tech",
    ipoPrice: 25000n,
    totalVolume: 20000,
  },
];

async function main() {
  for (const stock of INITIAL_STOCKS) {
    await prisma.stock.upsert({
      where: { symbol: stock.symbol },
      update: {},
      create: {
        symbol: stock.symbol,
        name: stock.name,
        sector: stock.sector,
        ipoPrice: stock.ipoPrice,
        lastPrice: stock.ipoPrice,
        totalVolume: stock.totalVolume,
        ipoSharesRemaining: stock.totalVolume,
      },
    });
  }
  console.log(`Seeded ${INITIAL_STOCKS.length} stocks.`);
}

main()
  .catch((err) => {
    console.error("Seed failed: ", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
