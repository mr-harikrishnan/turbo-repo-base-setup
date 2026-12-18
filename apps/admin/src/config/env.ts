import "server-only";
import { z } from "zod";

const envSchema = z.object({
  APP_URL: z.url(),
  MONGODB_URI: z.string().min(1),
  JWT_SECRET: z.string().min(32),
});

export const env = envSchema.parse({
  APP_URL: process.env.APP_URL,
  MONGODB_URI: process.env.MONGODB_URI,
  JWT_SECRET: process.env.JWT_SECRET,
});
