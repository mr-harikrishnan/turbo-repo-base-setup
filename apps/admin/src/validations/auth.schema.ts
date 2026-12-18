import { z } from "zod";

export const loginSchema = z.object({
    email: z.email().trim().toLowerCase(),
    password: z
        .string()
        .min(1, "Password is required")
        .refine(
            (value) => new TextEncoder().encode(value).length <= 72,
            "Password is too long",
        ),
});

export type LoginInput = z.infer<typeof loginSchema>;