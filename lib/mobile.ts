/**
 * True only in the offline static bundle embedded in the Android APK.
 *
 * That build has no Next.js server or auth API, so it runs as a local guest.
 * The hosted web app uses the real Better Auth session.
 */
export const isOfflineBuild = process.env.NEXT_PUBLIC_MOBILE_OFFLINE === "1";
