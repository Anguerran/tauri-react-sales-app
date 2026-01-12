import { z } from "zod";
export const validateCreateOrder = z.object({
  qty: z.number().min(1),
  targetArticleId: z.number(),
});
