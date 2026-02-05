import { z } from "zod";
import { ExpenseCategory } from "./expense.dto";

export const CreateExpenseValidator = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    category: z.nativeEnum(ExpenseCategory),
    amount: z.coerce.number().positive("Amount must be positive"),
    mileageDistance: z.coerce.number().positive().optional(),
    perDiemDays: z.coerce.number().positive().optional(),
});
