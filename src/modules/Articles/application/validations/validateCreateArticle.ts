import { number, z } from "zod";
export const validateCreateArticle = z.object({
  designation: z.string().min(1, { message: "Designation is required" }),
  price: number().min(1, { message: "Price must be greater than 0" }),
  description: z.string().min(1, { message: "Description is required" }),
});
