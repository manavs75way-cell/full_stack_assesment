import mongoose, { Schema, Document } from "mongoose";
import { ApprovalSchema, ApprovalAction } from "./approval.dto";
import { ApproverRole } from "../common/types/workflow.types";

export interface IApproval extends Omit<ApprovalSchema, "_id">, Document { }

const ApprovalModelSchema = new Schema<IApproval>({
    expenseId: { type: Schema.Types.ObjectId, ref: "Expense", required: true, index: true },
    approverId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    approverRole: { type: String, enum: Object.values(ApproverRole), required: true },
    action: { type: String, enum: Object.values(ApprovalAction), required: true },
    comment: { type: String, maxlength: 500 },
    createdAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model<IApproval>("Approval", ApprovalModelSchema);
