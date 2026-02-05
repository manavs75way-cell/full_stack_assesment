import { Router } from "express";
import * as reportController from "./report.controller";
import { authenticateJwt } from "../common/middleware/auth.middleware";
import { checkRole } from "../common/middleware/role.middleware";
import { Role } from "../common/constants/roles.constant";

const router = Router();

router.use(authenticateJwt);

router.get(
    "/monthly",
    checkRole([Role.FINANCE, Role.MANAGER]),
    reportController.getMonthlyReportHandler
);

router.get(
    "/export",
    checkRole([Role.FINANCE]),
    reportController.exportReportHandler
);

export default router;
