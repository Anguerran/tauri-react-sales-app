import { z } from "zod";
import { validateCreateArticle } from "../../validations/validateCreateArticle";

export type CreateArticleCommand = z.infer<typeof validateCreateArticle>;
