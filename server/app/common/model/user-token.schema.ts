import mongoose, { Schema, Document } from "mongoose";

export interface IUserToken extends Document {
    userId: mongoose.Types.ObjectId;
    token: string;
    createdAt: Date;
}

const UserTokenSchema = new Schema<IUserToken>({
    userId: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "User"
    },
    token: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 30 * 86400
    }
});

export default mongoose.model<IUserToken>("UserToken", UserTokenSchema);
