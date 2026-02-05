import { z } from "zod";
import mongoose from "mongoose";
import { BaseSchema } from "../common/dto/base.dta";
import { ApproverRole } from "../common/types/workflow.types";

export enum ApprovalAction {
    APPROVED = "APPROVED",
    REJECTED = "REJECTED"
}

export interface ApprovalSchema extends BaseSchema {
    expenseId: mongoose.Types.ObjectId | string;
    approverId: mongoose.Types.ObjectId | string;
    approverRole: ApproverRole;
    action: ApprovalAction;
    comment?: string;
    createdAt: Date;
}

export const CreateApprovalDtoSchema = z.object({
    action: z.nativeEnum(ApprovalAction),
    comment: z.string().max(500, "Comment cannot exceed 500 characters").optional()
}).refine((data) => {
    if (data.action === ApprovalAction.REJECTED && (!data.comment || data.comment.trim().length === 0)) {
        return false;
    }
    return true;
}, {
    message: "Comment is required when rejecting an expense",
    path: ["comment"]
});

export type CreateApprovalDto = z.infer<typeof CreateApprovalDtoSchema>;
