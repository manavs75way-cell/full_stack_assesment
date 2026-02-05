import { z } from "zod";
import { Role } from "../constants/roles.constant";

export const RegisterUserSchema = z.object({
    name: z
        .string()
        .min(2, "Name must be at least 2 characters"),
    email: z
        .string()
        .email("Invalid email address"),
    password: z
        .string()
        .min(6, "Password must be at least 6 characters"),
    role: z
        .nativeEnum(Role)
        .optional(),
    managerId: z
        .string()
        .optional(),
});

export type RegisterUserDto = z.infer<typeof RegisterUserSchema>;

export const LoginUserSchema = z.object({
    email: z
        .string()
        .email("Invalid email address"),
    password: z
        .string()
        .min(1, "Password is required"),
});

export type LoginUserDto = z.infer<typeof LoginUserSchema>;

export const RefreshTokenSchema = z.object({
    refreshToken: z
        .string()
        .min(1, "Refresh token is required"),
});

export type RefreshTokenDto = z.infer<typeof RefreshTokenSchema>;
