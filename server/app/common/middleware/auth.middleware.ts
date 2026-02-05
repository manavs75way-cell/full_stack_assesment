import { Request, Response, NextFunction } from "express";
import { verifyAccessToken } from "../helper/jwt.helper";

export const authenticateJwt = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        res.status(401).json({ message: "Authorization header required" });
        return;
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
        res.status(401).json({ message: "Token required" });
        return;
    }

    try {
        const payload = verifyAccessToken(token) as { userId: string; role: string };
        req.user = payload;
        next();
    } catch (error) {
        res.status(403).json({ message: "Invalid or expired token" });
    }
};
