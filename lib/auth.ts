import fs from "node:fs";
import path from "node:path";

import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import Database from "better-sqlite3";

// Relative import on purpose: the Better Auth CLI loads this file directly and
// does not resolve the `@/` alias.
import { enabledSocialProviders } from "./auth-providers";

/**
 * Auth runs with **zero environment variables** right now: the secret falls back
 * to a dev constant and the database is a local SQLite file. Everything here is
 * overridable later by adding .env.local — see .env.example.
 */
const DEV_SECRET = "automate-dev-only-secret-change-me-in-production-0123456789";
const DEV_URL = "http://localhost:3000";

/** Host with port (e.g. "localhost:3000"). Better Auth matches the full Host header. */
function hostOf(value: string | undefined): string | null {
  if (!value) return null;
  try {
    return new URL(value).host;
  } catch {
    return null;
  }
}

/**
 * Resolve the base URL from the incoming request host instead of one fixed URL.
 * This keeps OAuth working on localhost, a tunnel (trycloudflare) and the
 * deployed domain: the callback and the state cookie always use the same host
 * the browser is on. Without this, a tunnel URL in BETTER_AUTH_URL made the
 * callback go to the tunnel while the state cookie stayed on localhost, which
 * failed with "State mismatch: State not persisted correctly".
 */
const configuredUrl = process.env.BETTER_AUTH_URL ?? DEV_URL;
const configuredHost = hostOf(configuredUrl);
const allowedHosts = Array.from(
  new Set(
    [
      "localhost",
      "localhost:*",
      "127.0.0.1",
      "127.0.0.1:*",
      "[::1]",
      "[::1]:*",
      configuredHost,
      configuredHost?.endsWith(".trycloudflare.com") ? "*.trycloudflare.com" : null,
      hostOf(process.env.NEXT_PUBLIC_APP_URL),
    ].filter((host): host is string => Boolean(host)),
  ),
);

const databaseFile =
  process.env.AUTH_DB_FILE ?? path.join(process.cwd(), "data", "automate.auth.db");

fs.mkdirSync(path.dirname(databaseFile), { recursive: true });

const socialProviders: Record<string, { clientId: string; clientSecret: string }> = {};

if (enabledSocialProviders.includes("google")) {
  socialProviders.google = {
    clientId: process.env.GOOGLE_CLIENT_ID as string,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
  };
}

if (enabledSocialProviders.includes("facebook")) {
  socialProviders.facebook = {
    clientId: process.env.FACEBOOK_CLIENT_ID as string,
    clientSecret: process.env.FACEBOOK_CLIENT_SECRET as string,
  };
}

export const auth = betterAuth({
  appName: "AutoMate",
  secret: process.env.BETTER_AUTH_SECRET ?? DEV_SECRET,
  baseURL: {
    allowedHosts,
    protocol: "auto",
    fallback: configuredUrl,
  },
  advanced: {
    // Trust x-forwarded-proto / x-forwarded-host from the local tunnel so the
    // resolved URL is https on the public tunnel host.
    trustedProxyHeaders: true,
  },
  trustedOrigins: [
    process.env.BETTER_AUTH_URL ?? DEV_URL,
    process.env.NEXT_PUBLIC_APP_URL ?? "",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "https://localhost",
    "capacitor://localhost",
  ].filter(Boolean),

  database: new Database(databaseFile),

  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
    requireEmailVerification: false,
  },

  socialProviders,

  session: {
    expiresIn: 60 * 60 * 24 * 7,
    updateAge: 60 * 60 * 24,
    cookieCache: {
      enabled: true,
      maxAge: 60 * 5,
    },
  },

  user: {
    deleteUser: { enabled: false },
  },

  // nextCookies must stay last.
  plugins: [nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
