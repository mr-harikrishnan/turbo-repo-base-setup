// import { loadEnvConfig } from "@next/env";
// import mongoose from "mongoose";
// import { z } from "zod";

// loadEnvConfig(process.cwd(), true);

// async function seedAdmin() {
//     const { connectDB } = await import("../src/lib/db");
//     const { hashPassword } = await import("../src/lib/password");
//     const { UserModel } = await import("../src/models/user.model");
//     const { UserRole } = await import("../src/enums/user-role.enum");

//     const credentials = z
//         .object({
//             name: z.string().trim().min(1),
//             email: z.string().trim().toLowerCase().pipe(z.email()),
//             password: z.string().min(5).refine(
//                 (value) => Buffer.byteLength(value, "utf8") <= 72,
//             ),
//         })
//         .parse({
//             name: process.env.SEED_ADMIN_NAME,
//             email: process.env.SEED_ADMIN_EMAIL,
//             password: process.env.SEED_ADMIN_PASSWORD,
//         });

//     await connectDB();
//     await UserModel.init();

//     const existingUser = await UserModel.exists({
//         email: credentials.email,
//     });

//     if (existingUser) return;

//     await UserModel.create({
//         name: credentials.name,
//         email: credentials.email,
//         passwordHash: await hashPassword(credentials.password),
//         role: UserRole.ADMIN,
//         isActive: true,
//     });
// }

// seedAdmin()
//     .catch((error) => {
//         if (error instanceof z.ZodError) {
//             console.error(
//                 error.issues.map((issue) => ({
//                     field: issue.path.join("."),
//                     code: issue.code,
//                 })),
//             );
//         } else {
//             console.error(error instanceof Error ? error.name : "Unknown error");
//         }

//         process.exitCode = 1;
//     })
//     .finally(async () => {
//         await mongoose.disconnect();
//     });