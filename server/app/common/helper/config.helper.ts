import dotenv from "dotenv";
import path from "path";

const envFile = process.env.NODE_ENV === "production" ? ".env.production" : ".env.local";
dotenv.config({ path: path.resolve(process.cwd(), envFile) });

export const config = {
    port: process.env.PORT || 5000,
    env: process.env.NODE_ENV || "Development",
    mongoURI: process.env.MONGODB_URI || "mongodb://localhost:27017/erws",
    jwtSecret: process.env.JWT_SECRET || "access_secret",
    jwtRefreshSecret: process.env.JWT_REFRESH_SECRET || "refresh_secret",

};