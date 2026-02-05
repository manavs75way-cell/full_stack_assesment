import jwt from "jsonwebtoken";
import { config } from "./config.helper";

export const generateTokens = (payload: { userId: string; role: string }) => {
    const accessToken = jwt.sign(
        payload,
        config.jwtSecret || "secret",
        {
            expiresIn: "15m"
        }
    );
    const refreshToken = jwt.sign(
        payload,
        config.jwtRefreshSecret || "refreshSecret",
        {
            expiresIn: "7d"
        }
    );
    return { accessToken, refreshToken };
};

export const verifyAccessToken = (token: string) => {
    return jwt.verify(token, config.jwtSecret || "secret");
};

export const verifyRefreshToken = (token: string) => {
    return jwt.verify(token, config.jwtRefreshSecret || "refreshSecret");
};
