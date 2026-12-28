import { betterAuth } from "better-auth";
import { getPool } from "./db";
import { authConfigured } from "./config";
import { PlatformError } from "./errors";
import { hasOfficerRole, requireOfficerRole } from "./officer-access";
import { normalizeEmail, type Actor } from "./validation";

function createAuth() {
  const baseURL = process.env.BETTER_AUTH_URL!;
  if (process.env.NODE_ENV === "production" && !baseURL.startsWith("https://")) throw new PlatformError("NOT_CONFIGURED", "Secure sign-in is not configured.", 503);
  const database = getPool();
  return betterAuth({
    database, baseURL, secret: process.env.BETTER_AUTH_SECRET!,
    trustedOrigins: [new URL(baseURL).origin],
    onAPIError: { errorURL: new URL("/officer", baseURL).href },
    emailAndPassword: { enabled: false },
    socialProviders: {
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID!,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        prompt: "select_account",
        disableSignUp: true,
        disableIdTokenSignIn: true,
      },
    },
    user: {
      async validateUserInfo({ user, source }) {
        // Better Auth supplies the local owner ID of the already-linked Google account.
        if (source.action !== "sign-in" || source.oauth?.providerId !== "google" ||
            user.emailVerified !== true || !user.id || !await hasOfficerRole(database, user.id)) {
          return { error: "officer_access_required" };
        }
      },
    },
    account: { accountLinking: { enabled: false }, encryptOAuthTokens: true },
    session: { expiresIn: 60 * 60 * 24 * 7, updateAge: 60 * 60 * 24, cookieCache: { enabled: false } },
    rateLimit: { enabled: true, storage: "database", window: 60, max: 30 },
    databaseHooks: { user: {
      create: { before: async user => ({ data: { ...user, email: normalizeEmail(user.email) } }) },
      update: { before: async user => ({ data: { ...user, ...(user.email ? { email: normalizeEmail(user.email) } : {}) } }) },
    } },
    logger: { disabled: true }, // Driver/provider errors can contain private values. HTTP logs contain only metadata.
  });
}
let instance: ReturnType<typeof createAuth> | undefined;
export function getAuth() {
  if (!authConfigured()) throw new PlatformError("NOT_CONFIGURED", "Secure sign-in is not available yet. Please contact the chapter.", 503);
  return instance ??= createAuth();
}
export async function requireOfficerActor(headers: Headers): Promise<Actor> {
  const session = await getAuth().api.getSession({ headers, query: { disableRefresh: true } });
  if (!session?.user || !session.user.emailVerified) throw new PlatformError("SIGN_IN_REQUIRED", "Sign in with a verified account to continue.", 401);
  await requireOfficerRole(getPool(), session.user.id);
  return { userId: session.user.id, email: normalizeEmail(session.user.email), emailVerified: true };
}
