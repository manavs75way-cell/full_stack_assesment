import { Request, Response } from "express";
import * as expenseService from "./expense.service";
import { CreateExpenseDtoSchema } from "./expense.dto";

export const createExpense = async (req: Request, res: Response) => {
    try {
        const validatedData = CreateExpenseDtoSchema.parse(req.body);
        const userId = req.user!.userId;
        const receiptPath = req.file ? req.file.filename : undefined;

        const expense = await expenseService.createExpense(userId, validatedData, receiptPath);
        res.status(201).json({ success: true, message: "Expense created successfully", data: expense });
    } catch (error: any) {
        res.status(400).json({ success: false, message: error.message, errors: error.errors });
    }
};

export const getMyExpenses = async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const expenses = await expenseService.getMyExpenses(userId);
        res.status(200).json({ success: true, data: expenses });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getExpenseById = async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const expenseId = req.params.id as string;
        const expense = await expenseService.getExpenseById(expenseId, userId);

        if (!expense) {
            return res.status(404).json({ success: false, message: "Expense not found" });
        }

        res.status(200).json({ success: true, data: expense });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};
