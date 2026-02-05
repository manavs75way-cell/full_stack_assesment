import { BaseSchema } from "../common/dto/base.dta";
import mongoose from "mongoose";
import { z } from "zod";
import { Role } from "../common/constants/roles.constant";
import { ApproverRole } from "../common/types/workflow.types";

export enum ExpenseStatus {
    DRAFT = "DRAFT",
    PENDING_MANAGER = "PENDING_MANAGER",
    PENDING_FINANCE = "PENDING_FINANCE",
    APPROVED = "APPROVED",
    REJECTED = "REJECTED",
    REIMBURSED = "REIMBURSED"
}

export enum ExpenseCategory {
    TRAVEL = "TRAVEL",
    FOOD = "FOOD",
    ACCOMMODATION = "ACCOMMODATION",
    MISC = "MISC"
}

export interface ExpenseSchema extends BaseSchema {
    employeeId: mongoose.Types.ObjectId | string;
    title: string;
    description: string;
    category: ExpenseCategory;

    baseAmount: number;
    mileageDistance?: number;
    mileageAmount?: number;
    perDiemDays?: number;
    perDiemAmount?: number;
    calculatedAmount: number;

    receiptUrl?: string;
    status: ExpenseStatus;
    policyFlags: string[];
    currentApproverRole?: ApproverRole;

    submittedAt: Date;
    approvedAt?: Date;
    paidAt?: Date;
}

export const CreateExpenseDtoSchema = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    category: z.nativeEnum(ExpenseCategory),
    amount: z.coerce.number().positive("Amount must be positive"),
    mileageDistance: z.coerce.number().positive().optional(),
    perDiemDays: z.coerce.number().positive().optional(),
});

export type CreateExpenseDto = z.infer<typeof CreateExpenseDtoSchema>;
