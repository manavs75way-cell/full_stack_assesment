import { Router } from "express";
import * as approvalController from "./approval.controller";
import { authenticateJwt } from "../common/middleware/auth.middleware";
import { checkRole } from "../common/middleware/role.middleware";
import { Role } from "../common/constants/roles.constant";

const router = Router();

router.use(authenticateJwt);

router.post(
    "/:expenseId/action",
    checkRole([Role.MANAGER, Role.FINANCE]),
    approvalController.approveExpenseHandler
);

router.get(
    "/manager/pending",
    checkRole([Role.MANAGER]),
    approvalController.getPendingApprovalsHandler
);

router.get(
    "/:expenseId/history",
    approvalController.getApprovalHistoryHandler
);

router.get(
    "/my-history",
    approvalController.getMyApprovalHistoryHandler
);

export default router;
