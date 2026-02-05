import { Request, Response } from "express";
import * as approvalService from "./approval.service";
import { CreateApprovalDtoSchema } from "./approval.dto";

export const approveExpenseHandler = async (req: Request, res: Response) => {
    try {
        const { expenseId } = req.params;
        const validatedData = CreateApprovalDtoSchema.parse(req.body);
        const { userId, role } = req.user!;

        const result = await approvalService.approveExpense(expenseId as string, userId, role, validatedData);
        res.status(200).json({ success: true, message: "Action processed successfully", data: result });
    } catch (error: any) {
        const status = error.name === "ZodError" ? 400 : 400;
        res.status(status).json({ success: false, message: error.message, errors: error.errors });
    }
};

export const getApprovalHistoryHandler = async (req: Request, res: Response) => {
    try {
        const { expenseId } = req.params;
        const history = await approvalService.getApprovalHistory(expenseId as string);
        res.status(200).json({ success: true, data: history });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getMyApprovalHistoryHandler = async (req: Request, res: Response) => {
    try {
        const { userId } = req.user!;
        const history = await approvalService.getMyApprovalHistory(userId);
        res.status(200).json({ success: true, data: history });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getPendingApprovalsHandler = async (req: Request, res: Response) => {
    try {
        const { userId } = req.user!;
        const pending = await approvalService.getPendingApprovals(userId);
        res.status(200).json({ success: true, data: pending });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};
