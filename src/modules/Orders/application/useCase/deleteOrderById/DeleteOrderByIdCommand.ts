import { z } from "zod";
import { validateDeleteOrderById } from "../../validations/validateDeleteOrderById";

export type DeleteOrderByIdCommand = z.infer<typeof validateDeleteOrderById>;
