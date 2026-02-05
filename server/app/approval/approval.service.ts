import Expense from "../expense/expense.model";
import Approval from "./approval.model";
import User from "../user/user.model";
import { CreateApprovalDto, ApprovalAction } from "./approval.dto";
import { ExpenseStatus } from "../expense/expense.dto";
import { ApproverRole } from "../common/types/workflow.types";
import { notificationService } from "../common/helper/notification.helper";
import mongoose from "mongoose";

export const approveExpense = async (
    expenseId: string,
    userId: string,
    userRole: string,
    data: CreateApprovalDto
) => {
    const expense = await Expense.findById(expenseId);
    if (!expense) throw new Error("Expense not found");

    if ([ExpenseStatus.APPROVED, ExpenseStatus.REJECTED, ExpenseStatus.REIMBURSED].includes(expense.status)) {
        throw new Error(`Expense is already ${expense.status}`);
    }
    if (expense.employeeId.toString() === userId) {
        throw new Error("You cannot approve your own expense");
    }

    if (expense.currentApproverRole !== userRole) {
        throw new Error(`Current approver role must be ${expense.currentApproverRole}`);
    }
    if (userRole === ApproverRole.MANAGER) {
        const employee = await User.findById(expense.employeeId);
        if (!employee) throw new Error("Employee not found");

        if (employee.managerId?.toString() !== userId) {
            throw new Error("You are not the assigned manager for this employee");
        }
    }

    let newStatus = expense.status;
    let nextApproverRole: ApproverRole | undefined = expense.currentApproverRole;

    if (data.action === ApprovalAction.REJECTED) {
        newStatus = ExpenseStatus.REJECTED;
        nextApproverRole = undefined;
    } else {
        if (userRole === ApproverRole.MANAGER) {
            newStatus = ExpenseStatus.PENDING_FINANCE;
            nextApproverRole = ApproverRole.FINANCE;
        } else if (userRole === ApproverRole.FINANCE) {
            newStatus = ExpenseStatus.APPROVED;
            nextApproverRole = undefined;
            expense.approvedAt = new Date();
        }
    }

    expense.status = newStatus;
    expense.currentApproverRole = nextApproverRole;
    await expense.save();
    await Approval.create({
        expenseId: expense._id,
        approverId: userId,
        approverRole: userRole,
        action: data.action,
        comment: data.comment,
        createdAt: new Date()
    });

    await notificationService.triggerApprovalNotification({
        expenseId: expense._id.toString(),
        description: expense.title,
        employeeId: expense.employeeId.toString(),
        triggeredBy: userId,
        newStatus: newStatus,
        comment: data.comment
    });

    return expense;
};

export const getApprovalHistory = async (expenseId: string) => {
    return Approval.find({ expenseId }).sort({ createdAt: 1 }).populate("approverId", "name email");
};

export const getMyApprovalHistory = async (userId: string) => {
    return Approval.find({ approverId: userId }).sort({ createdAt: -1 }).populate({
        path: "expenseId",
        select: "title amount status"
    });
};

export const getPendingApprovals = async (managerId: string) => {
    const employees = await User.find({ managerId }).select("_id");
    const employeeIds = employees.map(u => u._id);

    return Expense.find({
        status: ExpenseStatus.PENDING_MANAGER,
        employeeId: { $in: employeeIds }
    }).sort({ submittedAt: -1 }).populate("employeeId", "name email");
};
