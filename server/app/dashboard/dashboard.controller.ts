import { Request, Response } from "express";
import * as dashboardService from "./dashboard.service";

export const getEmployeeDashboard = async (req: Request, res: Response) => {
    try {
        const { userId } = req.user!;
        const stats = await dashboardService.getEmployeeStats(userId);
        res.status(200).json({ success: true, data: stats });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getManagerDashboard = async (req: Request, res: Response) => {
    try {
        const { userId } = req.user!;
        const stats = await dashboardService.getManagerStats(userId);
        res.status(200).json({ success: true, data: stats });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getFinanceDashboard = async (req: Request, res: Response) => {
    try {
        const stats = await dashboardService.getFinanceStats();
        res.status(200).json({ success: true, data: stats });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};
