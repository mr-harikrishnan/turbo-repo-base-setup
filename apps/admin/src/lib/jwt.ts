import "server-only";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { env } from "@/config/env";

const tokenSchema = z.object({
    sub: z.string().regex(/^[a-f\d]{24}$/i),
    exp: z.number(),
});

export function generateToken(userId: string) {
    return jwt.sign({}, env.JWT_SECRET, {
        subject: userId,
        algorithm: "HS256",
        expiresIn: "8h",
    });
}

export function verifyToken(token: string) {
    try {
        return tokenSchema.parse(
            jwt.verify(token, env.JWT_SECRET, {
                algorithms: ["HS256"],
            }),
        );
    } catch {
        return null;
    }
}