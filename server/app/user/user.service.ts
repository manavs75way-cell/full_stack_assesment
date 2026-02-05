import User, { IUser } from "./user.model";
import UserToken from "../common/model/user-token.schema";

import { hashPassword, comparePassword } from "../common/helper/password.helper";
import { generateTokens, verifyRefreshToken } from "../common/helper/jwt.helper";
import { RegisterUserDto as RegisterDto, LoginUserDto as LoginDto } from "../common/dto/auth.dto";

export const createUser = async (data: RegisterDto) => {
    const existingUser = await User.findOne({ email: data.email });
    if (existingUser) {
        throw new Error("User already exists");
    }

    if (data.managerId) {
        const manager = await User.findById(data.managerId);
        if (!manager) {
            throw new Error("Invalid manager ID");
        }
    }

    const hashedPassword = await hashPassword(data.password);
    const user = await User.create({
        ...data,
        password: hashedPassword,
    });

    const userObj = user.toObject();
    delete userObj.password;
    return userObj;
};

export const loginUser = async (data: LoginDto) => {
    const user = await User.findOne({ email: data.email }).select("+password");
    if (!user || !user.password) {
        throw new Error("Invalid credentials");
    }

    const isMatch = await comparePassword(data.password, user.password);
    if (!isMatch) {
        throw new Error("Invalid credentials");
    }

    const tokens = generateTokens({ userId: user._id.toString(), role: user.role });

    await UserToken.create({ userId: user._id, token: tokens.refreshToken });

    const userObj = user.toObject();
    delete userObj.password;

    const userResponse = {
        id: userObj._id.toString(),
        name: userObj.name,
        email: userObj.email,
        role: userObj.role,
    };

    return { user: userResponse, ...tokens };
};

export const logoutUser = async (refreshToken: string) => {
    await UserToken.deleteOne({ token: refreshToken });
};

export const refreshUserToken = async (refreshToken: string) => {
    const payload = verifyRefreshToken(refreshToken) as { userId: string; role: string };

    const tokenDoc = await UserToken.findOne({ token: refreshToken, userId: payload.userId });
    if (!tokenDoc) {
        throw new Error("Invalid refresh token");
    }

    await UserToken.deleteOne({ _id: tokenDoc._id });

    const tokens = generateTokens({ userId: payload.userId, role: payload.role });
    await UserToken.create({ userId: payload.userId, token: tokens.refreshToken });

    return tokens;
};

export const getUserById = async (userId: string) => {
    return User.findById(userId).select("-password");
};
