import { Request, Response } from "express";
import * as financeService from "./finance.service";

export const reimburseExpenseHandler = async (req: Request, res: Response) => {
    try {
        const expenseId = req.params.expenseId as string;
        const { userId } = req.user!;

        const result = await financeService.reimburseExpense(expenseId, userId);
        res.status(200).json({ success: true, message: "Expense reimbursed successfully", data: result });
    } catch (error: any) {
        res.status(400).json({ success: false, message: error.message });
    }
};

export const getPendingExpensesHandler = async (req: Request, res: Response) => {
    try {
        const result = await financeService.getPendingExpenses();
        res.status(200).json(result);
    } catch (error: any) {
        res.status(400).json({ success: false, message: error.message });
    }
};
