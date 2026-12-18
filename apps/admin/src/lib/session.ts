import "server-only";
import { cookies } from "next/headers";

const COOKIE_NAME = "admin_session";

export async function setSession(token: string) {
    const cookieStore = await cookies();

    cookieStore.set(COOKIE_NAME, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 8,
    });
}

export async function getSession() {
    return (await cookies()).get(COOKIE_NAME)?.value;
}

export async function deleteSession() {
    (await cookies()).delete(COOKIE_NAME);
}