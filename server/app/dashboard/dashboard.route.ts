import { Router } from "express";
import * as dashboardController from "./dashboard.controller";
import { authenticateJwt } from "../common/middleware/auth.middleware";
import { checkRole } from "../common/middleware/role.middleware";
import { Role } from "../common/constants/roles.constant";

const router = Router();

router.use(authenticateJwt);

router.get(
    "/employee",
    checkRole([Role.EMPLOYEE]),
    dashboardController.getEmployeeDashboard
);

router.get(
    "/manager",
    checkRole([Role.MANAGER]),
    dashboardController.getManagerDashboard
);

router.get(
    "/finance",
    checkRole([Role.FINANCE]),
    dashboardController.getFinanceDashboard
);

export default router;
