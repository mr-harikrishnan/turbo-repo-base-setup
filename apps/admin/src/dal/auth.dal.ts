// Data Access Layer (DAL)
// A server-side function to verify whether the logged-in user is valid and authorized.


import "server-only";
import { connection } from "next/server";
import { cache } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { verifyToken } from "@/lib/jwt";
import { connectDB } from "@/lib/db";
import { UserModel } from "@/models/user.model";
import { UserRole } from "@/enums/user-role.enum";

export const getCurrentUser = cache(async () => {
    // Execute authentication at request time to avoid JWT prerendering errors.
    await connection();
    
    const token = await getSession();

    if (!token) return null;

    const payload = verifyToken(token);

    if (!payload) return null;

    await connectDB();

    const user = await UserModel.findOne({
        _id: payload.sub,
        isActive: true,
        role: UserRole.ADMIN,
    }).select("name email role");

    if (!user) return null;

    return {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        role: user.role,
    };
});

export async function requireAuth() {
    const user = await getCurrentUser();

    if (!user) redirect("/login");

    return user;
}