import { Request, Response } from "express";
import * as userService from "./user.service";

export const register = async (req: Request, res: Response) => {
    try {
        const user = await userService.createUser(req.body);
        res.status(201).json(user);
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const result = await userService.loginUser(req.body);
        res.json(result);
    } catch (error: any) {
        res.status(401).json({ message: error.message });
    }
};

export const logout = async (req: Request, res: Response) => {
    try {
        const { refreshToken } = req.body;
        await userService.logoutUser(refreshToken);
        res.status(204).send();
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};

export const refreshToken = async (req: Request, res: Response) => {
    try {
        const { refreshToken } = req.body;
        const tokens = await userService.refreshUserToken(refreshToken);
        res.json(tokens);
    } catch (error: any) {
        res.status(403).json({ message: error.message });
    }
};

export const getMe = async (req: Request, res: Response) => {
    try {
        const user = await userService.getUserById(req.user!.userId);
        res.json(user);
    } catch (error: any) {
        res.status(500).json({ message: error.message });
    }
};
