import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/db/index";
import * as schema from "@/db/schema";

const authBaseURL = getAuthBaseURL();

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "sqlite",
    schema,
  }),
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: authBaseURL,
  basePath: "/api/auth",
  emailAndPassword: {
    enabled: true,
  },
  plugins: [nextCookies()],
});

let setupPromise;

export async function ensureAuthSetup() {
  if (!setupPromise) setupPromise = setupAuth();
  return setupPromise;
}

async function setupAuth() {
  await auth.$context;
}

function getAuthBaseURL() {
  if (!process.env.BETTER_AUTH_URL) return undefined;

  try {
    return new URL(process.env.BETTER_AUTH_URL).origin;
  } catch {
    return process.env.BETTER_AUTH_URL;
  }
}
