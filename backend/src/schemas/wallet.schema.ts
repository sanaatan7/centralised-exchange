import z from "zod";
const minorUnitAmountSchema = z
  .union([
    z
      .number()
      .int("amount must be a whole number")
      .refine(Number.isSafeInteger, "Use a string for a very large amount"),
    z.string().regex(/^\d+$/, "amount must be a positive integer string"),
  ])
  .transform((val) => BigInt(val))
  .refine((val) => val > 0n, "Amount must be a positive integer string");

export const cashTransferSchema = z.object({
  amount: minorUnitAmountSchema,
});

export const transactionsQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(20),
  cursor: z.string().uuid("cursor must be a valid transaction ID").optional(),
});

export type CashTransferInput = z.infer<typeof cashTransferSchema>;
export type TransactionsQuery = z.infer<typeof transactionsQuerySchema>;
