import { createAuthClient } from "better-auth/react";

/**
 * Browser auth client.
 *
 * On the hosted web app this stays on the current origin. A future hosted APK
 * can point `NEXT_PUBLIC_APP_URL` at the same Better Auth deployment.
 */
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL || undefined,
  fetchOptions: {
    credentials: "include",
  },
});
