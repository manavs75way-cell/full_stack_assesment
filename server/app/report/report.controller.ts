import { Request, Response } from "express";
import * as reportService from "./report.service";

export const getMonthlyReportHandler = async (req: Request, res: Response) => {
    try {
        const report = await reportService.getMonthlyReports();
        res.status(200).json({ success: true, data: report });
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const exportReportHandler = async (req: Request, res: Response) => {
    try {
        const { month, year } = req.query;
        const csv = await reportService.generateCsvExport(
            month ? Number(month) : undefined,
            year ? Number(year) : undefined
        );

        res.header("Content-Type", "text/csv");
        res.attachment("expenses-report.csv");
        res.send(csv);
    } catch (error: any) {
        res.status(500).json({ success: false, message: error.message });
    }
};
