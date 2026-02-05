import Expense, { IExpense } from "./expense.model";
import { CreateExpenseDto, ExpenseCategory, ExpenseStatus } from "./expense.dto";
import { ApproverRole } from "../common/types/workflow.types";

const MILEAGE_RATE = 10;
const PER_DIEM_RATE = 50;

const CATEGORY_LIMITS: Record<ExpenseCategory, number> = {
    [ExpenseCategory.TRAVEL]: 5000,
    [ExpenseCategory.FOOD]: 2000,
    [ExpenseCategory.ACCOMMODATION]: 7000,
    [ExpenseCategory.MISC]: 1000,
};

export const createExpense = async (userId: string, data: CreateExpenseDto, receiptPath?: string): Promise<IExpense> => {
    const baseAmount = data.amount;
    const mileageDistance = data.mileageDistance || 0;
    const perDiemDays = data.perDiemDays || 0;

    const mileageAmount = mileageDistance * MILEAGE_RATE;
    const perDiemAmount = perDiemDays * PER_DIEM_RATE;
    const calculatedAmount = baseAmount + mileageAmount + perDiemAmount;

    const policyFlags: string[] = [];
    const limit = CATEGORY_LIMITS[data.category];
    if (calculatedAmount > limit) {
        policyFlags.push("LIMIT_EXCEEDED");
    }

    const expense = await Expense.create({
        employeeId: userId,
        title: data.title,
        description: data.description,
        category: data.category,

        baseAmount,
        mileageDistance,
        mileageAmount,
        perDiemDays,
        perDiemAmount,
        calculatedAmount,

        receiptUrl: receiptPath,
        status: ExpenseStatus.PENDING_MANAGER,
        policyFlags,
        currentApproverRole: ApproverRole.MANAGER,

        submittedAt: new Date(),
    });

    return expense;
};

export const getMyExpenses = async (userId: string): Promise<IExpense[]> => {
    return Expense.find({ employeeId: userId }).sort({ createdAt: -1 });
};

export const getExpenseById = async (expenseId: string, userId: string): Promise<IExpense | null> => {
    const expense = await Expense.findOne({ _id: expenseId, employeeId: userId });
    return expense;
};
