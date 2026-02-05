import { Router } from "express";
import * as userController from "./user.controller";
import { authenticateJwt } from "../common/middleware/auth.middleware";
import { validateResource } from "../common/middleware/validation.middleware";
import { RegisterUserSchema, LoginUserSchema, RefreshTokenSchema } from "../common/dto/auth.dto";

const router = Router();

router.post("/register", validateResource(RegisterUserSchema), userController.register);
router.post("/login", validateResource(LoginUserSchema), userController.login);
router.post("/refresh-token", validateResource(RefreshTokenSchema), userController.refreshToken);
router.post("/logout", userController.logout);
router.get("/me", authenticateJwt, userController.getMe);

export default router;
