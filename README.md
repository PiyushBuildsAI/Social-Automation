# AutoMate

AutoMate is a social-automation app built with Next.js 16 (App Router), Tailwind
CSS 4, Better Auth, and Capacitor 6. The web app uses real sessions and a local
SQLite auth database. There is no seeded demo data: screens show the signed-in
user and honest empty states until social accounts are connected.

## Run locally

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000). Local development works
without a `.env.local`: Better Auth uses a development secret and
`data/automate.auth.db`.

## Google sign-in

1. Create a **Web application** OAuth client in
   [Google Cloud Console](https://console.cloud.google.com/apis/credentials).
2. Add these **Authorized redirect URIs**:
   - `http://localhost:3000/api/auth/callback/google`
   - `https://YOUR_DOMAIN/api/auth/callback/google`
3. Copy the environment template and fill in the values:

   ```bash
   cp .env.example .env.local
   ```

   ```dotenv
   GOOGLE_CLIENT_ID=...
   GOOGLE_CLIENT_SECRET=...
   BETTER_AUTH_SECRET=generate-a-long-random-string
   BETTER_AUTH_URL=http://localhost:3000
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. Restart `bun run dev`. The Google button on `/signin` becomes active.

Email/password remains available as a real Better Auth fallback. Do not expose
the server build publicly with the development secret; set
`BETTER_AUTH_SECRET` and `BETTER_AUTH_URL` in production.

## Data and theme

- All mock records were removed from `lib/data.ts`; it now contains shared types
  and colour mappings only.
- Home, Inbox, Leads, Notifications, Analytics and Broadcast render empty states
  until real data exists.
- Theme is stored under `automate:theme` in `localStorage`, applied as
  `data-theme="dark"` on `<html>`, and set before first paint to avoid a flash.
  The switch is in **Profile → Appearance**.

## Android APK

```bash
bun run build:mobile-web   # static export with the offline guest session
bun run cap:sync           # copy the export into android/
bun run apk                # compile, zipalign and sign
```

Output: `dist/automate-<version>.apk` plus a `.sha256` file. The release signing
key lives outside the repo at `~/.android/automate-release.jks` (password in
`~/.android/automate-release-password`). Keep both to publish updates.

The APK is an **offline guest build**. It has no Next.js server, SQLite database,
or `/api/auth` endpoint, so Google OAuth cannot complete inside the bundled
static app. The sign-in screens explain this and offer a local guest session.
Google sign-in works on the hosted web app. A future hosted-APK build needs either
the hosted app loaded in the WebView or a token/deep-link auth flow.

Android hardware back is handled by `@capacitor/app`: it goes back through the
WebView history and only exits the app when there is no history left.

## In-app updates

The APK checks the latest public GitHub release and shows an update prompt on
Home and a persistent “App updates” row on Profile. The UI is gated by
`isOfflineBuild`, so the normal web build is unchanged.

To ship an update:

1. Bump `version` in `package.json` and `versionCode` / `versionName` in
   `android/app/build.gradle`.
2. Commit and push the version bump.
3. Run `bun run release:apk`; it builds and signs the APK and creates the next
   GitHub release with the APK and checksum attached.

## Scripts

| Command | Purpose |
| --- | --- |
| `bun run dev` | Next.js development server |
| `bun run build` | Production web build |
| `bun run lint` | ESLint |
| `bun run build:mobile-web` | Offline static export used by the APK |
| `bun run cap:sync` | Copy `out/` into the Capacitor Android project |
| `bun run apk` | Build and sign the release APK |
| `bun run release:apk` | Build, sign, and publish a GitHub release |
