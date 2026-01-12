import { z } from "zod";
import { validateFindAllOrderByDate } from "../../validations/validateFindAllOrderByDate";

export type FindAllOrderByDateCommand = z.infer<typeof validateFindAllOrderByDate>;
