import { z } from "zod";
 export const validateFindAllOrderByDate = z.object({ 
    searchDate: z.string().min(1)
 })