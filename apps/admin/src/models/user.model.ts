import "server-only";
import mongoose, { Schema, type InferSchemaType } from "mongoose";
import { UserRole } from "@/enums/user-role.enum";

const userSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        passwordHash: {
            type: String,
            required: true,
            select: false,
        },
        role: {
            type: String,
            enum: Object.values(UserRole),
            default: UserRole.ADMIN,
            required: true,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    },
);

export type User = InferSchemaType<typeof userSchema>;

export const UserModel =
    (mongoose.models.User as mongoose.Model<User> | undefined) ??
    mongoose.model<User>("User", userSchema);