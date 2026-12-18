"use server";

import { redirect } from "next/navigation";
import { login } from "@/services/auth.service";
import { loginSchema } from "@/validations/auth.schema";
import { generateToken } from "@/lib/jwt";
import { setSession, deleteSession } from "@/lib/session";

export async function loginAction(
    _previousState: { success: boolean; message: string },
    formData: FormData,
) {
    const result = loginSchema.safeParse({
        email: formData.get("email"),
        password: formData.get("password"),
    });

    if (!result.success) {
        return { success: false, message: "Invalid email or password" };
    }

    const user = await login(result.data);

    if (!user) {
        return { success: false, message: "Invalid email or password" };
    }

    const token = generateToken(user.id);
    await setSession(token);

    redirect("/dashboard");
}


export async function logoutAction() {
    await deleteSession();
    redirect("/login");
}