import { z } from "zod";
import { validateCreateOrder } from "../../validations/validateCreateOrder";

export type CreateOrderCommand = z.infer<typeof validateCreateOrder>;
