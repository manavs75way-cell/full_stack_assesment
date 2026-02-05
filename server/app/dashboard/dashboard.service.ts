import Expense from "../expense/expense.model";
import { ExpenseStatus } from "../expense/expense.dto";
import User from "../user/user.model";
import Approval from "../approval/approval.model";
import { ApprovalAction } from "../approval/approval.dto";
import mongoose from "mongoose";

export const getEmployeeStats = async (userId: string) => {
    const stats = await Expense.aggregate([
        { $match: { employeeId: new mongoose.Types.ObjectId(userId) } },
        {
            $group: {
                _id: null,
                totalPending: {
                    $sum: { $cond: [{ $in: ["$status", [ExpenseStatus.PENDING_MANAGER, ExpenseStatus.PENDING_FINANCE]] }, 1, 0] }
                },
                totalApproved: {
                    $sum: { $cond: [{ $eq: ["$status", ExpenseStatus.APPROVED] }, 1, 0] }
                },
                totalRejected: {
                    $sum: { $cond: [{ $eq: ["$status", ExpenseStatus.REJECTED] }, 1, 0] }
                },
                reimbursedTotalAmount: {
                    $sum: { $cond: [{ $eq: ["$status", ExpenseStatus.REIMBURSED] }, "$calculatedAmount", 0] }
                }
            }
        }
    ]);

    return stats[0] || { totalPending: 0, totalApproved: 0, totalRejected: 0, reimbursedTotalAmount: 0 };
};

export const getManagerStats = async (managerId: string) => {
    const employees = await User.find({ managerId }).select("_id");
    const employeeIds = employees.map(u => u._id);

    const pendingCount = await Expense.countDocuments({
        status: ExpenseStatus.PENDING_MANAGER,
        employeeId: { $in: employeeIds }
    });

    const approvedCount = await Approval.countDocuments({
        approverId: managerId,
        action: ApprovalAction.APPROVED
    });

    const rejectedCount = await Approval.countDocuments({
        approverId: managerId,
        action: ApprovalAction.REJECTED
    });

    return {
        pendingCount,
        approvedCount,
        rejectedCount
    };
};

export const getFinanceStats = async () => {
    const pendingPayment = await Expense.countDocuments({ status: ExpenseStatus.APPROVED });

    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const monthlyReimbursed = await Expense.aggregate([
        {
            $match: {
                status: ExpenseStatus.REIMBURSED,
                paidAt: { $gte: startOfMonth }
            }
        },
        {
            $group: {
                _id: null,
                total: { $sum: "$calculatedAmount" }
            }
        }
    ]);

    return {
        expensesPendingPayment: pendingPayment,
        monthlyReimbursedTotal: monthlyReimbursed[0]?.total || 0
    };
};
