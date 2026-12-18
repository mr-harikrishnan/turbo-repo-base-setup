import "server-only";
import { connectDB } from "@/lib/db";
import { verifyPassword } from "@/lib/password";
import { UserModel } from "@/models/user.model";
import { UserRole } from "@/enums/user-role.enum";
import type { LoginInput } from "@/validations/auth.schema";

export async function login({ email, password }: LoginInput) {
  await connectDB();

  const user = await UserModel.findOne({
    email,
    isActive: true,
    role: UserRole.ADMIN,
  }).select("+passwordHash");

  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    return null;
  }

  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
  };
}
