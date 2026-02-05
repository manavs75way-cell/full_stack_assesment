import express from "express";
import userRoutes from "./user/user.route";
import expenseRoutes from "./expense/expense.route";
import approvalRoutes from "./approval/approval.route";
import financeRoutes from "./finance/finance.route";
import dashboardRoutes from "./dashboard/dashboard.route";
import reportRoutes from "./report/report.route";

const router = express.Router();

router.use("/users", userRoutes);
router.use("/expenses", expenseRoutes);
router.use("/approvals", approvalRoutes);
router.use("/finance", financeRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/reports", reportRoutes);

export default router;
