import Expense from "../expense/expense.model";
import { ExpenseStatus } from "../expense/expense.dto";
import { Parser } from "json2csv";

export const getMonthlyReports = async () => {
    return Expense.aggregate([
        {
            $group: {
                _id: {
                    month: { $month: "$submittedAt" },
                    year: { $year: "$submittedAt" },
                    category: "$category"
                },
                totalAmount: { $sum: "$calculatedAmount" },
                count: { $sum: 1 }
            }
        },
        { $sort: { "_id.year": -1, "_id.month": -1 } }
    ]);
};

export const generateCsvExport = async (month?: number, year?: number) => {
    const query: any = {
        status: { $in: [ExpenseStatus.APPROVED, ExpenseStatus.REIMBURSED] }
    };

    if (month && year) {
        const startDate = new Date(year, month - 1, 1);
        const endDate = new Date(year, month, 0);
        query.submittedAt = { $gte: startDate, $lte: endDate };
    }

    const expenses = await Expense.find(query).populate("employeeId", "name email");

    const fields = [
        { label: "Employee Name", value: "employeeId.name" },
        { label: "Employee Email", value: "employeeId.email" },
        { label: "Category", value: "category" },
        { label: "Amount", value: "calculatedAmount" },
        { label: "Status", value: "status" },
        { label: "Approved Date", value: (row: any) => row.approvedAt ? row.approvedAt.toISOString() : "" },
        { label: "Paid Date", value: (row: any) => row.paidAt ? row.paidAt.toISOString() : "" }
    ];

    const json2csvParser = new Parser({ fields });
    return json2csvParser.parse(expenses);
};
