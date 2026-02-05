import { Router } from "express";
import * as financeController from "./finance.controller";
import { authenticateJwt } from "../common/middleware/auth.middleware";
import { checkRole } from "../common/middleware/role.middleware";
import { Role } from "../common/constants/roles.constant";

const router = Router();

router.use(authenticateJwt);

router.post(
    "/:expenseId/reimburse",
    checkRole([Role.FINANCE]),
    financeController.reimburseExpenseHandler
);

router.get(
    "/pending",
    checkRole([Role.FINANCE]),
    financeController.getPendingExpensesHandler
);

export default router;
