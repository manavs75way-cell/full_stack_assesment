import { z } from 'zod';
import { UserRole } from '../../types/auth';

export const loginSchema = z.object({
    email: z.string().email('Please enter a valid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type LoginSchema = z.infer<typeof loginSchema>;

export const registerSchema = z
    .object({
        name: z.string().min(2, 'Name must be at least 2 characters'),
        email: z.string().email('Please enter a valid email address'),
        password: z.string().min(6, 'Password must be at least 6 characters'),
        confirmPassword: z.string().min(6, 'Please confirm your password'),
        role: z.nativeEnum(UserRole).optional(),
        managerId: z.string().optional().refine((val) => !val || /^[0-9a-fA-F]{24}$/.test(val), 'Invalid Manager ID format (must be 24 hex characters)'),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords don't match",
        path: ['confirmPassword'],
    })
    .refine(
        (data) => {
            if (data.role === UserRole.EMPLOYEE && (!data.managerId || data.managerId.trim() === '')) {
                return false;
            }
            return true;
        },
        {
            message: 'Manager ID is required for Employees',
            path: ['managerId'],
        }
    );

export type RegisterSchema = z.infer<typeof registerSchema>;
