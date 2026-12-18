// Reuse MongoDB connection across requests and hot reloads.

import "server-only";
import mongoose from "mongoose";
import { env } from "@/config/env";

const globalForMongoose = globalThis as typeof globalThis & {
    mongoosePromise?: Promise<typeof mongoose>;
};

export async function connectDB() {
    if (!globalForMongoose.mongoosePromise) {
        globalForMongoose.mongoosePromise = mongoose
            .connect(env.MONGODB_URI)
            .catch((error) => {
                globalForMongoose.mongoosePromise = undefined;
                throw error;
            });
    }

    return globalForMongoose.mongoosePromise;
}