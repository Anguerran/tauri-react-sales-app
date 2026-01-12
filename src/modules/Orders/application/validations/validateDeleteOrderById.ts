import { z } from "zod";
 export const validateDeleteOrderById = z.object({ 
    targetId:z.number().min(1)
 })