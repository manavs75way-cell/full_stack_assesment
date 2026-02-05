import { Request, Response, NextFunction } from "express";
import { ZodSchema, ZodError } from "zod";

export const validateResource = (schema: ZodSchema) => (req: Request, res: Response, next: NextFunction) => {
    try {
        schema.parse(req.body);
        next();
    } catch (error) {
        if (error instanceof ZodError) {
            const errors = (error as any).errors || (error as any).issues;
            res.status(400).json({ message: "Validation error", errors });
        } else {
            res.status(500).json({ message: "Internal server error" });
        }
    }
};
