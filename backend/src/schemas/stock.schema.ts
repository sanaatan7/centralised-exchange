import z from "zod";

export const stockSymbolParamSchema = z.object({
  symbol: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{1,5}$/, "Invalid stock symbol"),
});

export const liststocksQuerySchema = z.object({
  sector: z.string().trim().min(1).max(60).optional(),
});

export const ipoBuySchema = z.object({
  quantity: z
    .number()
    .int("Quantity must be an integer")
    .positive("Quantity must be positive")
    .max(10000, "Quantity exceeds maximum"),
});

export type StockSymbolParam = z.infer<typeof stockSymbolParamSchema>;
export type ListStocksQuery = z.infer<typeof liststocksQuerySchema>;
export type IpoBuy = z.infer<typeof ipoBuySchema>;
