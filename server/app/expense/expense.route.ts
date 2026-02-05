import { Router } from "express";
import * as expenseController from "./expense.controller";
import { authenticateJwt } from "../common/middleware/auth.middleware";
import { checkRole } from "../common/middleware/role.middleware";
import { Role } from "../common/constants/roles.constant";
import { uploadReceipt } from "../common/middleware/upload.middleware";

const router = Router();

router.use(authenticateJwt);

router.post(
    "/",
    checkRole([Role.EMPLOYEE]),
    uploadReceipt,
    expenseController.createExpense
);

router.get(
    "/my",
    checkRole([Role.EMPLOYEE]),
    expenseController.getMyExpenses
);

router.get(
    "/:id",
    checkRole([Role.EMPLOYEE]),
    expenseController.getExpenseById
);

export default router;
