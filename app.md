# app.md — Project diary

> **How to use this file:** it is the running history of this project. Every agent
> must **read it before starting** and **append a new entry when a task is done**.
> Use the newest entry at the bottom. Be honest — record what failed, what is
> unverified, and what is left open. See `AGENT.md` for the full rules.

---

## 2026-10-09 — Build the AutoMate onboarding screen from a design reference

**Request.** Recreate the attached onboarding screen ("first screen.png") in
Next.js + TypeScript with the same UI, fonts and colours.

**Stack.** Next.js 16.4 (App Router, Turbopack), React 19, TypeScript strict,
Tailwind CSS v4 (`@tailwindcss/turbopack`, configured via `next.config.ts`).

### What was built

The stock create-next-app page was replaced with the onboarding screen.

| File | Purpose |
| --- | --- |
| `app/globals.css` | Tailwind v4 `@theme inline` tokens: AutoMate palette + font vars. Dark-mode override removed (design is light-only). |
| `app/layout.tsx` | `next/font/google` — Baloo 2 (`--font-baloo`, display) + Quicksand (`--font-quicksand`, body). AutoMate metadata. |
| `app/page.tsx` | The screen: brand bar, headline, intro, illustration, three value props, pagination, CTA, footer link. |
| `components/automate-logo.tsx` | The violet four-point bloom with a yellow bolt. |
| `components/decorations.tsx` | Hand-drawn flourishes: `SlashMarks`, `Squiggle`, `UnderlineSwoosh`. |
| `components/icons.tsx` | Line-art icons: `ArrowRight`, `ChevronRight`, `Bolt`, `Wand`, `GrowChart`. |
| `components/onboarding-illustration.tsx` | The whole doodle scene as one inline SVG. |
| `AGENT.md` | Rules every agent must read before working here. |
| `app.md` | This diary. |

### Fonts and colours (the interesting decisions)

- Heading/wordmark/CTA use **Baloo 2** (chunky, rounded, playful); body copy uses
  **Quicksand** (geometric rounded). Both are Google variable fonts, self-hosted
  by `next/font` — no runtime request to Google.
- Palette read off the reference: violet `#7c3aed` (with `#8b5cf6` for the CTA
  gradient), ink `#2b2340`, muted ink `#6f6a85`, sun yellow `#fbbf24`, lavender
  cloud `#ede9fc`, mint `#2fa36b`, amber `#f0a020`.

### The illustration

There was no asset to import, so the doodle scene was rebuilt by hand as a single
inline SVG (viewBox `0 0 360 234`): a lavender cloud made of overlapping
ellipses, dashed arrows with an SVG marker arrowhead, six app cards (Instagram,
Notion, Gmail, Slack, Google Sheets, WhatsApp), a paper-plane dart, sparkles, and
the mascot (raised arm, blush, crown, violet laptop with a yellow bolt). The Gmail
mark uses Google's official 5-path colour geometry; the others are simplified to
read clearly at ~50 px.

### Corrections made during the task

1. **Removed the iOS status bar.** The first pass included a 9:41 / signal / wifi /
   battery row copied from the reference image. The user pointed out this is an
   **app screen, not a phone mockup**, so the row and `components/status-bar.tsx`
   were deleted. This also bought ~40 px of vertical space. Recorded as a rule in
   `AGENT.md` §3.
2. **Vertical fit.** The first render was 921 px tall, so the footer fell below the
   fold. Spacing, the four-line headline's leading and the intro paragraph were
   tightened so the whole screen fits in one phone viewport (393 × 852).
3. **Intro paragraph** was wrapping to three lines; it is now the two lines of the
   reference. The line break after "…set your rules," is explicit (`<br />`) because
   natural wrapping put "and" on the first line at this width.
4. **Paper plane** first rendered as a flat kite. It is now built as the classic
   two-facet send-dart and rotated -135° so the nose points up-left like the
   reference.
5. **Docs.** `AGENT.md` (mandatory rules) and `app.md` (this diary) were added at
   the user's request.
6. **Mascot's mouth** was a small dark oval that read as a nose. It is now a wide
   open smile, which is what the reference shows.

### Verification

- `bunx tsc --noEmit` — passes.
- `bun run lint` — passes.
- `bun run build` — passes; `/` prerenders as static.
- All three were re-run **after** the final illustration edit, not only before it.
- Browser console — clean (only the React DevTools notice and HMR logs).
- Measured in the browser at 393 × 852: `scrollHeight` is exactly 852 and
  `scrollWidth` 393, so the screen fills one phone viewport with no scrolling and
  nothing clipped. Logo at (24, 20) 42×42, wordmark at x=76, headline 345 px wide
  starting at y=96.
- A dev server was already running on port 3000 for this project (started by the
  user), so that instance was reused instead of starting a second one. It restarted
  once mid-task; the page was reloaded and re-verified after.

### Still open

- The `Log In` link points at `/login`, which does not exist yet.
- `Skip` and `Get Started Free` are non-functional buttons (no destination wired).
- The screen is page one of three; the two pagination dots after it have no
  screens behind them yet.
- Pixel-level differences remain in the doodle (the mascot and brand marks are
  hand-drawn approximations of the reference art, not the original asset).
- `AGENT.md` was written by the agent on the user's behalf — the user should review
  and adjust the rules, since it is meant to be *their* rulebook.
- Not checked on a real device or in Safari/Firefox; only Chromium at 393 × 852.

---

## 2026-10-09 — Build the social-automation app (16 more screens)

**Request.** "Create these screens in Next.js — this is a social media automation
app after all." Reference: `2.png`, a 16-screen sheet. One brand decision was
taken up front with the user: the mockup's "Better WebStack" welcome screen was
**restyled as AutoMate** rather than introducing a second brand.

### What was built

16 screens, plus an index, all statically prerendered:

| # | Route | Screen |
| --- | --- | --- |
| 02 | `/welcome` | Welcome — crown doodle, outlined "Mate", social glyphs, black CTA |
| 03 | `/signup` | Create your account — fields, Google/Apple OAuth |
| 04 | `/connect` | Connect social accounts — Instagram + Messenger cards |
| 05 | `/home` | Dashboard — 4 stat tiles, today's activity |
| 06 | `/automations` | Automation library with Use actions |
| 07 | `/automations/select-post` | Pick the trigger post |
| 08 | `/automations/new` | Trigger + action builder, active toggle |
| 09 | `/automations/flow` | Step diagram with connectors |
| 10 | `/inbox` | Conversation list |
| 11 | `/inbox/[id]` | Chat thread with link-preview card |
| 12 | `/leads` | Leads with status pills |
| 13 | `/analytics` | Metrics + area chart with tooltip |
| 14 | `/broadcast` | Broadcast message composer |
| 15 | `/schedule` | Active hours, days, timezone |
| 16 | `/notifications` | Activity + system feed |
| 17 | `/profile` | Account menu, theme toggle, log out |

The onboarding screen at `/` was kept and its CTAs were wired up:
Skip → `/home`, Get Started Free → `/welcome`, Log In → `/signup`.

New files: `lib/data.ts` (typed mock data + a single `Tint` → Tailwind class
map), `components/app/line-icons.tsx`, `components/app/form-icons.tsx`,
`components/app/shell.tsx`, `components/app/ui.tsx`, `components/app/bottom-nav.tsx`,
and one `page.tsx` per route.

### Decisions worth remembering

- **One tint map.** Every coloured surface (stat tiles, icon squares, badges,
avatars) resolves through `tintClasses` in `lib/data.ts`, so the palette stays
consistent and re-theming is a one-file change.
- **The bottom nav's fourth slot is contextual** — it shows Automations normally
and swaps to Leads on `/leads`, matching the reference sheet. Done in
`bottom-nav.tsx` with `usePathname`.
- **No status bar anywhere**, per `AGENT.md` §3.
- Tabs, toggles, chips, post selection and the audience radios are interactive
  (client components) but do not filter or persist data — they are prototype
  affordances, not wired behaviour.

### Bugs found and fixed during the task

1. **Missing colour utilities.** `bg-pink-soft` and `bg-sky-soft` rendered as
   transparent. The tokens were correct in the source **and present in the
   production CSS** — the *dev server* had compiled `app/globals.css` before the
   new tokens existed and never recompiled the theme. Verified by grepping both
   the dev-served CSS (missing) and `.next/static/chunks/*.css` (present), then
   re-checked against a production server on :3100, where all four flow cards
   reported the right `rgb()` backgrounds. **If tints disappear, restart the dev
   server before changing any code.**
2. **Stale generated route types.** `PageProps<"/inbox/[id]">` failed to compile
   because `.next/types/routes.d.ts` still listed only `/`. Running a build (or
   hitting the dev server) regenerates it.
3. A doodle arrow overlapped the welcome copy; the doodle was moved and resized.
4. Sign-up's terms line was pinned to the bottom of the screen; it now sits under
   the Apple button, as in the reference.
5. `StatCard` gained a `positive` flag so a *falling* response time still reads as
   good news (green), like the reference.

### Verification

- `bunx tsc --noEmit` — passes. `bun run lint` — passes. `bun run build` — passes.
- All 18 routes return 200 from both a dev server and a production server.
- Visually checked at 393 × 852 and compared with the reference sheet: welcome,
  sign-up, home, conversation, analytics, automation flow, leads, create
  automation, notifications, profile.
- The remaining screens were confirmed by server-rendered content checks and the
  build (they were not eyeballed pixel-by-pixel).

### Still open

- Nothing is persisted: forms, toggles, tabs and buttons are UI only. No API, no
  auth, no database.
- `/` (AutoMate onboarding) and `/welcome` are two welcome-ish screens back to
  back. The user chose to keep both; the flow is onboarding → welcome → sign-up.
- `src`-less link previews and menu rows point at `#`.
- The reference sheet draws a phone frame and iOS status bar around every screen.
  Those are deliberately not implemented.

---

## 2026-10-25 — Production build and first GitHub release (v0.1.0)

**Request.** Build the AutoMate app and publish a runnable build to a GitHub
release.

### What was built

- `next.config.ts` now sets `output: "standalone"`, so `bun run build` emits a
  self-contained server at `.next/standalone`.
- Packaged the standalone server with `public/` and `.next/static/`, a
  schema-only SQLite auth database (no user rows) and a `RUN.md` with the
  environment table and PWA install steps.
- Release asset: `automate-v0.1.0-linux-x64.tar.gz` (Node 20+, Linux x64).

### Verification

- `bun run build` — passes (33 routes generated).
- Unpacked the artifact and ran `node server.js`:
  - `/` 200, `/signin` 200, `/manifest.webmanifest` 200
  - `/api/auth/ok` 200
  - `POST /api/auth/sign-up/email` 200 against a scratch database, then reset
    to schema-only.
- `/home` returns 307 to sign-in when unauthenticated, as designed.

### Still open

- Next.js 16.4.0 reports a security advisory; the build stops once to show the
  upgrade recommendation. Upgrade before exposing it to untrusted traffic.
- The artifact is Linux x64 only: `better-sqlite3` and `sharp` ship
  platform-specific binaries, so rebuild on the target platform for other OSes.
- There is no APK: AutoMate is a PWA. Install it from the browser with
  "Add to Home Screen".

---

## 2026-10-25 — Android APK (v0.2.0)

**Request.** Package AutoMate as an installable Android APK and publish it to the
`PiyushBuildsAI/Social-Automation` GitHub release. Scope for this build: install +
in-app notifications only; the phone must not need a server.

### What was built

- **Capacitor 6.2.2** wrapper in `android/` — app ID
  `com.piyushbuildsai.automate`, label `AutoMate`, version `0.2.0`
  (`versionCode 2`), `webDir: out`, HTTPS local scheme.
- **Offline static export** via `scripts/build-mobile-web.sh`. The script
  temporarily moves `app/api` and `proxy.ts`, removes the cacheComponents-only
  `instant` export from `app/layout.tsx`, and builds with
  `MOBILE_EXPORT=1 MOBILE_DEMO=1 NEXT_PUBLIC_MOBILE_DEMO=1`. It restores
  everything in an EXIT trap and automatically retries Next's one-time security
  advisory pause.
- **Demo session** in `lib/session.ts` plus `lib/mobile.ts`. In the APK,
  onboarding CTAs, sign-in and sign-up all enter `/home` without touching the
  missing auth API; the profile action becomes “Back to Home”.
- **Notifications**: the in-app notification feed at `/notifications` is linked
  from a bell on Home and from the Notifications row in Profile.
- **Branding**: adaptive/legacy launcher icons and splash images generated from
  `public/icons/icon-512.png` and `icon-maskable-512.png`.
- **Reproducible APK script**: `scripts/build-apk.sh` refreshes the web bundle,
  runs `cap sync android`, compiles a release APK, zipaligns and signs it, then
  writes `dist/automate-v0.2.0.apk` and its SHA-256 file.

### Verification

- `bun run lint` — passes (`android/**` added to ESLint ignores because Capacitor
  copies minified web assets into the project).
- `bun run build` — passes; the normal standalone web build is unchanged.
- `bash scripts/build-mobile-web.sh` — exits 0, writes all 32 static routes.
- Browser check of the export: `/`, `/home`, `/inbox`, `/inbox/priya`,
  `/notifications`, `/profile`; client-side navigation, Home bell, and demo
  sign-out label all work with no console errors.
- `apksigner verify` — v1, v2 and v3 signatures verify. `aapt dump badging`
  reports `com.piyushbuildsai.automate`, versionCode 2, versionName 0.2.0.
- APK size 4.1 MB; SHA-256
  `f9620d0b8a511fb0831d2dca81ce308abc4bf436d17d8959b965618486437732`.

### Failed / unverified

- **No Android runtime test.** Both the new `automate-test` AVD and the existing
  `salonpro` AVD crash during boot on this host (QEMU dies even with `-gpu off`
  and Vulkan disabled), and no physical device is attached. The static bundle was
  tested in Chromium, but the APK was not launched on a device.
- **No real push notifications.** The app has an in-app activity feed only. Push
  notifications when the app is closed would need FCM (or web-push) plus a
  backend.
- The APK uses a demo session: no real login, API, or SQLite database.

### Release

- GitHub release `v0.2.0`, asset `automate-v0.2.0.apk`.
- Next.js 16.4.0 is affected by a security advisory; upgrade to 16.4.3 before
  exposing the server build to untrusted traffic.

---

## 2026-10-25 — In-app update check (v0.3.0)

**Request.** Add update logic so a newer pushed build can be discovered by an
installed AutoMate APK, with the prompt matching the existing AutoMate UI.

### What was built

- **Version handoff.** `lib/version.ts` exposes `APP_VERSION`. The mobile web
  build reads `versionName` from `android/app/build.gradle` and injects it as
  `NEXT_PUBLIC_APP_VERSION`, so the checker and the installed APK agree.
  `AUTOMATE_APP_VERSION` is a test-only override.
- **Release checker.** `lib/updates.ts` calls
  `https://api.github.com/repos/PiyushBuildsAI/Social-Automation/releases/latest`,
  parses `tag_name`, picks the `.apk` asset, and compares it with the installed
  version. Results are cached for five minutes to stay well below GitHub's
  unauthenticated rate limit; errors are not cached so retry works immediately.
  The check also reruns when the app returns to the foreground.
  Error states cover offline, timeout, GitHub rate limiting, a missing release,
  and a release with no APK.
- **Home prompt.** `UpdateBanner` appears under the Home header only when a newer
  release exists. It shows the new version in a brand pill, offers
  “Download update”, and can be dismissed with “Later”. The dismissal is stored
  per version in `localStorage`, so a future release returns the prompt.
- **Profile card.** `UpdateCard` is a persistent “App updates” row added below
  the settings list. It shows the current version, checking/up-to-date/available/
  error states, a manual “Check again” action, a direct APK download, and a
  “What’s new” link to the GitHub release. It is gated by `isMobileDemo`, so the
  normal web UI is unchanged.
- **Icons.** Added download and refresh line icons to the existing icon set.
- **Release helper.** `scripts/release-apk.sh` (`bun run release:apk`) checks that
  `package.json` and Gradle versions match, requires a clean tree, builds/signs
  the APK, and creates the GitHub release with the APK and checksum attached.
- **Version bump.** `0.3.0` (`versionCode 3`) in `package.json` and
  `android/app/build.gradle`.

### Verification

- `bunx tsc --noEmit` — passes.
- `bun run lint` — passes.
- `bun run build` — passes after Next's one-time security-advisory pause/retry.
- Live API check from Bun: `0.1.0` → update available (`v0.2.0` APK URL);
  `0.3.0` → current.
- Static mobile export tested in Chromium at phone width:
  - With `AUTOMATE_APP_VERSION=0.1.9`: Home showed the update banner and Profile
    showed “Download v0.2.0”; the direct APK URL and release URL were correct.
  - “Later” hid the banner and the dismissal survived a reload.
  - With `AUTOMATE_APP_VERSION=0.3.0`: Home showed no banner and Profile showed
    “You're on the latest version of AutoMate.”
  - Simulated fetch failure: Profile showed the error message and “Try again”.
  - No console errors in any state.
- `bun run apk` — builds a signed APK:
  - `dist/automate-v0.3.0.apk` (4.1 MB)
  - `versionCode 3`, `versionName 0.3.0`, target SDK 34, min SDK 22
  - v1/v2/v3 signatures verify
  - SHA-256
    `9a2ea7f6ba20159f8352b3943cd9de2bab829c86e30b2efd64867a33096eb363`
  - The bundled JS contains `0.3.0`, `releases/latest`, and the update card copy.

### Failed / unverified

- **No Android runtime test.** No physical device is attached, and the
  `automate-test` AVD crashes with `SIGSEGV` during startup on this host. The
  external-browser APK download and Android package-install step were not
  exercised on a device.
- **v0.3.0 release.** Published after the verification pass; see Release below.
- **Pushing code alone does not update an installed APK.** A new signed release
  must be published. `bun run release:apk` does that after the version bump is
  committed and pushed. Automatic release-on-push (GitHub Actions + signing
  secrets) is not set up.
- **v0.2.0 has no update checker.** It cannot discover v0.3.0. Install v0.3.0
  manually first; the in-app prompt will work for releases after that (for
  example v0.3.1).
- The APK opens the downloaded APK in the phone browser; there is no in-app
  native package-installer flow or OTA web-bundle update.
- Next.js 16.4.0 security advisory remains; a patched 16.4.3 is available.

### Release

- Published `v0.3.0` as the latest GitHub release with
  `automate-v0.3.0.apk` and its checksum.
- The API check confirms `releases/latest` returns `v0.3.0` with the APK asset.

---

## 2026-10-25 — Next.js 16.4.3 security update (v0.3.1)

**Request.** Upgrade Next.js to the latest patched version and ship it.

### What changed

- `next` and `eslint-config-next` upgraded from `16.4.0` to `16.4.3`.
- Rebuilt the static mobile export and signed APK with 16.4.3.
- Bumped to `0.3.1` (`versionCode 4`) so installed v0.3.0 builds can discover
  this release through the in-app checker.
- Generalized the build retry comment; 16.4.3 no longer pauses for the 16.4.0
  security advisory.

### Verification

- `bunx tsc --noEmit` — passes.
- `bun run lint` — passes.
- `bun run build` — passes on Next.js 16.4.3 with no advisory pause.
- `bun run apk` — builds a signed APK:
  - `dist/automate-v0.3.1.apk`
  - `versionCode 4`, `versionName 0.3.1`
  - v1/v2/v3 signatures verify
  - SHA-256
    `febec87fd7fbb04cfebb8e0a236f8319434bc4bc93d8678fc93d8cefac2bcfc9`

### Release

- Published `v0.3.1` with the APK and checksum.

---

## 2026-12-28 — Wider web version (responsive desktop layout)

**Request.** Add a wider web version of the app in Next.js.

### What changed

- `components/app/shell.tsx` — `ScreenShell` now has a `nav` prop and a `size`
  prop (`"auth" | "wide"`). Below `lg` it stays the same phone column. At `lg`
  and up, `nav` screens get a sidebar plus a full-width content area, and other
  screens become a centred card (`560px` for auth, `768px` for `wide`).
  `ScreenHeader` centres at `max-w-4xl` on desktop.
- `components/app/desktop-nav.tsx` (new) — sidebar with logo, "New automation"
  button and links to Home, Inbox, Automations, Leads, Analytics, Broadcast,
  Schedule, Notifications and Profile. Hidden below `lg`.
- `components/app/bottom-nav.tsx` — hidden at `lg` and up.
- All signed-in screens pass `nav` to `ScreenShell` and cap their content at
  `max-w-3xl`–`max-w-5xl` with wider padding on desktop. Home stats go to 4
  columns, Profile rows to 2 columns.
- Onboarding (`/`) becomes a two-column card at `lg` (copy left, doodle and
  value props right). `/connect` widens to `max-w-3xl` with the two cards side
  by side. `/screens` becomes a two-column index.

### Verification

- `bunx tsc --noEmit` — passes.
- `bun run lint` — passes.
- `bun run build` — passes, same 24 routes.

### Not verified

- The desktop layout was not viewed in a browser (no screenshot at 1280+).
- The mobile layout and the offline APK web export were not re-tested; the
  changes are `lg:`-prefixed classes, so phone widths should be unchanged.

---

## 2026-12-28 — Hide secrets from agents

**Request.** Make an env ignore file and an agent ignore file so agents cannot see secrets.

### What changed

- `.gitignore` already ignored `.env*` (except `.env.example`) and `data/`. No change needed there.
- Added agent ignore files: `.cursorignore`, `.cursorindexingignore`, `.claudeignore`, `.aiderignore`, `.geminiignore`, `.agentignore`. They list `.env`, `.env.*` (but not `.env.example`), `data/`, `*.pem`, `*.key`, `*.jks` and `.freebuff/`.
- Added a rule to `AGENT.md` §7: never read those paths.

### Not verified

- An ignore file is only a request to an agent. It is not a hard block. The rule in `AGENT.md` depends on the agent following it.

---

## 2026-12-28 — Better Auth env check

- User added `BETTER_AUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` to `.env`. No code change was needed: `lib/auth.ts` already reads them.
- Verified on the running dev server: Next loads `.env`, `/api/auth/ok` returns `{"ok":true}`, Google button on `/signin` is enabled, and `POST /api/auth/sign-in/social` returns a Google OAuth URL with the env client ID and redirect URI `<BETTER_AUTH_URL>/api/auth/callback/google`.
- Not verified: the full Google callback (the redirect URI must be registered in the Google Cloud console).
- Open: `BETTER_AUTH_SECRET` is not set in `.env`, so the dev fallback secret is used. Set it before production.

---

## 2026-12-28 — Fix Google sign-in state mismatch

**Problem.** Google sign-in failed with `Better Auth: State mismatch: State not persisted correctly`. `lib/auth.ts` used the static `BETTER_AUTH_URL` (a trycloudflare tunnel) as `baseURL`, so a sign-in started on `localhost:3000` sent the callback to the tunnel while the state cookie stayed on localhost.

**Fix.**
- `lib/auth.ts`: `baseURL` is now a Better Auth dynamic config (`allowedHosts`, `protocol: "auto"`, `fallback` = `BETTER_AUTH_URL`). Allowed hosts: localhost, 127.0.0.1, `[::1]` with any port, the host of `BETTER_AUTH_URL` (and `*.trycloudflare.com` if it is a tunnel), and the host of `NEXT_PUBLIC_APP_URL`. Added `advanced.trustedProxyHeaders: true` so the tunnel's `x-forwarded-*` headers give https.
- `next.config.ts`: `allowedDevOrigins` now includes the tunnel host, so the tunnel can load dev assets.
- `.env.example`: documented the new base URL behaviour.

**Verified.** On the running dev server:
- Request with localhost host -> Google redirect_uri `http://localhost:3000/api/auth/callback/google`.
- Request with tunnel host + `x-forwarded-proto: https` -> redirect_uri `https://<tunnel>/api/auth/callback/google`.
- Callback with the stored state cookie passes the state check and fails later on the test code (`error=invalid_code`), as expected.
- `bunx tsc --noEmit`, `bun run lint`, `bun run build` pass.

**Not verified.** A real Google sign-in in a browser. The callback URL used in the browser must be registered in Google Cloud console. `BETTER_AUTH_SECRET` is still not set.

---

## 2026-12-28 — Cloudflare tunnel dev-origin fix

**Problem.** Through the trycloudflare quick tunnel the dev server answered `Unauthorized` to dev requests from the tunnel host. That text is the body of Next.js `block-cross-site-dev` when the origin is not in `allowedDevOrigins`. The tunnel then showed `malformed HTTP response "Unauthorized"`.

**Fix (minimal).**
- `next.config.ts`: replaced the env-derived `allowedDevOrigins` with the explicit `allowedDevOrigins: ["*.trycloudflare.com"]`. All other settings are unchanged.
- Restarted the dev server on port 3000.

**Verified.**
- `http://localhost:3000/` -> 200.
- `https://industry-instrumentation-tenant-yen.trycloudflare.com/` -> 200.
- HMR WebSocket upgrade `/_next/hmr` through the tunnel with the tunnel `Origin` -> 101 Switching Protocols.
- `/signin` through the tunnel renders Google as an active button.
- No `Blocked cross-origin` or `Unauthorized` lines in the dev log after restart.
- No `experimental.serverActions.allowedOrigins` was added: the logs showed no Server Action origin error.

**Not verified.** A full browser session over the tunnel (console + HMR over time).

---

## 2026-12-28 — Meta webhook endpoint

**Request.** Add `GET`/`POST /api/webhooks/meta` for Facebook Messenger,
Instagram messaging and comment events, with signature verification and
duplicate protection, using the existing trycloudflare public URL.

### What changed

- `app/api/webhooks/meta/route.ts` (new):
  - `GET` webhook verification: checks `hub.mode=subscribe` and
    `hub.verify_token` (constant-time compare with `META_WEBHOOK_VERIFY_TOKEN`)
    and returns `hub.challenge` as plain text. Bad token -> 403, missing
    challenge -> 400, missing env var -> 500.
  - `POST` event reception: reads the raw body and verifies
    `X-Hub-Signature-256` (HMAC-SHA256 with `META_APP_SECRET`, constant-time).
    Bad/missing signature -> 401, invalid JSON -> 400, missing env var -> 500.
    Valid events return `200 EVENT_RECEIVED` and are handled in
    `lib/meta-webhook.ts`.
- `lib/meta-webhook.ts` (new): parses `page` messaging (Messenger messages and
  postbacks), `page` feed comments, `instagram` messaging (DM and postback) and
  `instagram` comments. Skips Messenger echoes and non-comment feed changes.
  Duplicate protection: in-memory store on `globalThis` keyed by message `mid`,
  comment ID, or a hash of the postback/timestamp fields; 24h TTL, 10,000-entry
  cap. Events are logged with IDs only (no message text); this is the hook point
  for inbox/lead storage later.
- `.env.example`: added `META_PUBLIC_URL`, `META_WEBHOOK_VERIFY_TOKEN`,
  `META_APP_SECRET` with comments. `META_PUBLIC_URL` is documentation only; the
  route uses relative paths.

### Verification

- Direct handler tests (signed requests, temporary env values in the test
  process): valid GET challenge 200; wrong token 403; missing challenge 400;
  valid Messenger + Facebook comment POST 200 with 3 processed and 1 duplicate;
  resent payload -> all duplicates; Instagram message + comment POST 200;
  resent -> duplicates; bad secret 401; missing signature 401; invalid JSON 400.
- Live dev server `/api/webhooks/meta` returns 500 "Webhook verify token is not
  configured" because `META_*` vars are not in `.env` yet (route is reachable).
- `bunx tsc --noEmit`, `bun run lint`, `bun run build` pass.

### Not verified / open

- No real Meta webhook delivery yet: add `META_WEBHOOK_VERIFY_TOKEN` and
  `META_APP_SECRET` to `.env`, set the callback in Meta to
  `https://industry-instrumentation-tenant-yen.trycloudflare.com/api/webhooks/meta`
  and subscribe to fields.
- Duplicate store is in memory only: it resets on server restart and is not
  shared between instances.
- Handled events are only logged; nothing is saved to the inbox or database.

---

## 2026-12-28 — Restart dev server and verify Meta webhook verification

- Restarted `next dev` on port 3000. The Meta values were in `.env`, not `.env.local` (no `.env.local` file exists), and the restarted server loaded them from `.env`.
- Live checks on both `http://localhost:3000` and the trycloudflare tunnel:
  - Valid `GET /api/webhooks/meta` verification -> 200 `text/plain`, echoes `hub.challenge`.
  - Wrong `hub.verify_token` -> 403.
  - Signed `POST` with a test payload -> 200 `EVENT_RECEIVED`; bad signature -> 401.
- One tunnel check returned a transient Cloudflare 530; retries returned the expected statuses.
- **Leak note:** Next.js dev request logs print the full query string, so the verification `GET` wrote `hub.verify_token` into the dev log. The token was also shown in a log tail during this task. Rotate `META_WEBHOOK_VERIFY_TOKEN` in `.env` and Meta if it must stay secret, and avoid tailing dev logs after verification requests.
- No code change.

---

## 2026-12-28 — Hide webhook requests from dev logs

- `next.config.ts`: added `logging.incomingRequests.ignore: [/^\/api\/webhooks\/meta(?:\?|$)/]`, a Next.js 16 option documented in `node_modules/next/dist/docs/.../logging.md`. It stops the dev server from logging request lines for the webhook path, so query-string verify tokens no longer reach the dev log. Other routes still log.
- Restarted `next dev` on port 3000.
- Retested without printing secrets or full URLs, on localhost and the tunnel:
  - valid GET verification -> 200 plain text, challenge echoed; invalid token -> 403.
  - signed POST -> 200 `EVENT_RECEIVED`; invalid signature -> 401.
- Checked the new dev logs: 0 request lines for `/api/webhooks/meta`, token not present, only the safe `[meta-webhook] summary` lines.
- `META_WEBHOOK_VERIFY_TOKEN` still had length 32 in `.env` at test time; the 64-character rotation was not yet written. Restart again after replacing it.
- `bunx tsc --noEmit`, `bun run lint` pass.

---

## 2026-12-28 — Docker deployment

**Request.** Prepare AutoMate for Docker deployment: multi-stage Dockerfile, `.dockerignore`, compose service with health check, env outside the image, keep Bun/lockfile, and test the workflow.

### What changed

- `Dockerfile` (new):
  - `deps` stage (`oven/bun:1.3.13`): `bun install --frozen-lockfile` from `package.json` + `bun.lock`.
  - `builder` stage (`node:24-bookworm-slim`): runs `./node_modules/.bin/next build`. Next runs on Node because the Bun image's bundled `node` fallback (Bun itself) failed Turbopack page-data collection with `Expected CommonJS module to have a function wrapper`.
  - Generates `docker-auth-schema.sql` with Better Auth's `getMigrations`/`compileMigrations` during the build (idempotent `CREATE ... IF NOT EXISTS`).
  - `runner` stage (`node:24-bookworm-slim`): copies the existing `output: "standalone"` build (`server.js`, `.next/static`, `public`), runs as non-root `nextjs` (uid 1001), `HOSTNAME=0.0.0.0`, `PORT=3000`, `AUTH_DB_FILE=/app/data/automate.auth.db`, `HEALTHCHECK` on `GET /api/auth/ok`.
  - `CMD` applies the schema with `scripts/docker-init-db.mjs`, then `exec node server.js`.
- `.dockerignore` (new): excludes `node_modules`, `.next`, `.git`, `.env`/`.env.*`, `data`, keys/certs, logs/temp files, `android`, agent ignore files.
- `docker-compose.yml` (new): `app` service, port `3000:3000`, `restart: unless-stopped`, `env_file: .env`, explicit `NODE_ENV`/`HOSTNAME`/`PORT`/`AUTH_DB_FILE`, named volume `automate_data:/app/data` (SQLite persistence), health check.
- `scripts/docker-auth-schema.mjs` (new): build-time schema generator.
- `scripts/docker-init-db.mjs` (new): start-time schema initializer for a fresh SQLite volume.
- No app business logic changed. Existing Next build/start setup (`output: "standalone"`) and Bun lockfile kept.

### Verification

- `docker compose build` — image `automate:latest` built (430 MB).
- `docker compose up -d` — container healthy (`healthy`); logs show `[docker] auth database ready`, `Network: http://0.0.0.0:3000`; container socket listens on `00000000:0BB8` (0.0.0.0:3000).
- Health/routes: `/api/auth/ok` 200 `{"ok":true}`, `/` 200, `/signin` 200, `/home` 307 to `/signin` (unauthenticated).
- Auth DB on volume: tables `account, session, user, verification`.
- Meta webhook on the container: valid GET 200 plain-text challenge echoed; invalid token 403; signed POST 200 `EVENT_RECEIVED`; invalid signature 401; missing signature 401.
- Container logs: no verify token, no `verify_token` param, no client secret, no errors; `[meta-webhook] summary` logged.
- Reverse proxy OAuth test (temporary container with `BETTER_AUTH_URL=https://app.example.test`, `X-Forwarded-Proto: https`, `X-Forwarded-Host`): Google and Facebook sign-in returned 200 with `redirect_uri` = `https://app.example.test/api/auth/callback/<provider>`, state cookie set and `Secure`; untrusted host did not produce an attacker-host callback URL. Facebook was tested with dummy credentials only.
- Current `.env` config: Google sign-in returns a callback URI matching the configured public origin.
- Image contains no `.env`, no host DB, and no secret env values.
- `docker compose restart app` kept the DB and stayed healthy. `docker compose stop app` freed port 3000; `docker compose start app` returned to healthy.
- `bunx tsc --noEmit`, `bun run lint` pass. Next build passed inside the Docker build.

### Not verified / open

- `docker compose down` was refused by the tool hook, so full removal was not executed. Stop/start and restart were tested instead; `down` is documented as the shutdown command and keeps the named volume unless run with `-v`.
- No real browser OAuth round trip against Google or Meta/Facebook; only redirect URI/cookie generation through forwarded proxy headers was checked.
- `BETTER_AUTH_SECRET` is still not set in `.env`; the production container would use the development fallback secret until it is set.
- `FACEBOOK_CLIENT_ID` / `FACEBOOK_CLIENT_SECRET` are not set in `.env`; Meta/Facebook OAuth stays disabled until they are added (webhook env vars are present).
- Existing host DB at `data/automate.auth.db` is not copied into the named volume; migrate it separately if existing sessions/users are needed.
- Live Meta dashboard delivery still needs the public webhook URL configured and the current tunnel/domain in `BETTER_AUTH_URL` / `META_PUBLIC_URL`.

---

## 2026-12-28 — Add run.md and push main

- Added `run.md` with Docker and local Bun run steps, env variables, health check, reverse proxy/OAuth callback notes, and quick tunnel steps.
- No application code changed. The Docker stack was not rebuilt for this docs-only change.
