import Expense from "../expense/expense.model";
import { ExpenseStatus } from "../expense/expense.dto";
import { notificationService, NotificationType } from "../common/helper/notification.helper";

export const reimburseExpense = async (expenseId: string, financeUserId: string) => {
    const expense = await Expense.findById(expenseId);
    if (!expense) throw new Error("Expense not found");

    if (![ExpenseStatus.APPROVED, ExpenseStatus.PENDING_FINANCE].includes(expense.status)) {
        throw new Error(`Expense status is ${expense.status}. Only APPROVED or PENDING_FINANCE expenses can be reimbursed.`);
    }

    if (expense.status === ExpenseStatus.PENDING_FINANCE) {
        expense.approvedAt = new Date();
    }

    expense.status = ExpenseStatus.REIMBURSED;
    expense.paidAt = new Date();
    await expense.save();

    await notificationService.triggerNotification({
        type: NotificationType.EXPENSE_REIMBURSED,
        expenseId: expense._id.toString(),
        description: expense.title,
        employeeId: expense.employeeId.toString(),
        triggeredBy: financeUserId,
        newStatus: ExpenseStatus.REIMBURSED
    });

    return expense;
};

export const getPendingExpenses = async () => {
    return Expense.find({ status: { $in: [ExpenseStatus.APPROVED, ExpenseStatus.PENDING_FINANCE] } }).sort({ approvedAt: 1 });
};
