import mongoose, { Schema, Document } from "mongoose";
import { ExpenseSchema, ExpenseStatus, ExpenseCategory } from "./expense.dto";
import { Role } from "../common/constants/roles.constant";

export interface IExpense extends Omit<ExpenseSchema, "_id">, Document { }

const ExpenseModelSchema = new Schema<IExpense>({
    employeeId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, enum: Object.values(ExpenseCategory), required: true },

    baseAmount: { type: Number, required: true },
    mileageDistance: { type: Number },
    mileageAmount: { type: Number },
    perDiemDays: { type: Number },
    perDiemAmount: { type: Number },
    calculatedAmount: { type: Number, required: true },

    receiptUrl: { type: String },
    status: {
        type: String,
        enum: Object.values(ExpenseStatus),
        default: ExpenseStatus.PENDING_MANAGER,
        index: true
    },
    policyFlags: { type: [String], default: [] },
    currentApproverRole: { type: String, enum: [Role.MANAGER, Role.FINANCE] },

    submittedAt: { type: Date, default: Date.now },
    approvedAt: { type: Date },
    paidAt: { type: Date }
}, { timestamps: true });

export default mongoose.model<IExpense>("Expense", ExpenseModelSchema);
