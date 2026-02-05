import mongoose, { Schema, Document } from "mongoose";
import { BaseSchema } from "../common/dto/base.dta";

import { Role } from "../common/constants/roles.constant";

export interface IUser extends Omit<BaseSchema, "_id">, Document {
    name: string;
    email: string;
    password?: string;
    role: Role;
    managerId?: mongoose.Types.ObjectId;
}

const UserSchema = new Schema<IUser>({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    role: {
        type: String,
        enum: Object.values(Role),
        default: Role.EMPLOYEE
    },
    managerId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: false
    }
}, { timestamps: true });

export default mongoose.model<IUser>("User", UserSchema);
