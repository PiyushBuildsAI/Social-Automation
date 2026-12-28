# How to run AutoMate

Two ways to run the app: Docker (recommended) or local Bun development.

## 1. Run with Docker

You need Docker and Docker Compose.

### First time

Create the env file and fill in the values. Do not commit this file.

```bash
cp .env.example .env
```

Open `.env` and set at least:

- `BETTER_AUTH_SECRET` — a long random string. Do not use the dev fallback in production.
- `BETTER_AUTH_URL` — the public URL of the app, for example `https://your-domain.com`.
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` — for Google sign-in.
- `META_WEBHOOK_VERIFY_TOKEN`, `META_APP_SECRET` — for Meta webhooks.
- `FACEBOOK_CLIENT_ID`, `FACEBOOK_CLIENT_SECRET` — for Meta/Facebook sign-in (optional; the button stays off when missing).
- `META_PUBLIC_URL` — the public URL used for the Meta webhook callback.
- `NEXT_PUBLIC_APP_URL` — optional. Leave blank for same-origin use behind a reverse proxy.

### Build and start

```bash
docker compose up -d --build
```

This builds the image and starts the app on port 3000. It listens on `0.0.0.0`, so a reverse proxy or another machine can reach it.

Open <http://localhost:3000>.

### Check it is running

```bash
docker compose ps
docker compose logs -f app
curl http://localhost:3000/api/auth/ok
```

Expected health response: `{"ok":true}`. The container shows `healthy` after it starts.

### Start, stop, and remove

```bash
docker compose stop app      # stop the app, keep container and data
docker compose start app     # start it again
docker compose restart app   # restart it
docker compose down          # remove container and network, keep the database volume
docker compose down -v       # remove everything, including the database volume
```

The SQLite auth database lives in the named volume `automate_data` at `/app/data/automate.auth.db`. The container creates the auth tables on a fresh volume. Data stays across restarts and `docker compose down`.

### Required environment variables

`docker-compose.yml` loads `.env` at runtime. The image has no secrets.

| Variable | Notes |
| --- | --- |
| `BETTER_AUTH_SECRET` | Required in production. Long random string. |
| `BETTER_AUTH_URL` | Public origin, for example `https://your-domain.com`. |
| `NEXT_PUBLIC_APP_URL` | Optional. Blank means same-origin. |
| `AUTH_DB_FILE` | Set by Compose to `/app/data/automate.auth.db`. |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google sign-in. |
| `FACEBOOK_CLIENT_ID`, `FACEBOOK_CLIENT_SECRET` | Meta/Facebook sign-in. |
| `META_PUBLIC_URL` | Public origin for Meta callbacks. |
| `META_WEBHOOK_VERIFY_TOKEN` | Meta webhook verify token. |
| `META_APP_SECRET` | Meta app secret for webhook signatures. |

### Reverse proxy and OAuth

The app reads the public host and protocol from the request, using `Host`, `X-Forwarded-Host`, and `X-Forwarded-Proto`. Your reverse proxy must forward these headers.

Add these callback URLs in the provider consoles:

- Google: `https://YOUR_DOMAIN/api/auth/callback/google`
- Meta/Facebook: `https://YOUR_DOMAIN/api/auth/callback/facebook`

Set the Meta webhook callback to:

```text
https://YOUR_DOMAIN/api/webhooks/meta
```

The webhook verify token must match `META_WEBHOOK_VERIFY_TOKEN`.

### Run with a Quick Tunnel

For a quick public URL during testing:

```bash
cloudflared tunnel --url http://localhost:3000
```

Use the tunnel URL as `BETTER_AUTH_URL` and `META_PUBLIC_URL`. Add the tunnel callback URLs in Google and Meta. Restart the app after you change `.env`.

## 2. Run locally with Bun

You need Bun 1.3.13 or newer.

```bash
bun install
bun run dev
```

Open <http://localhost:3000>. Local development works without `.env`, using a development secret and `data/automate.auth.db`.

To use real services, copy `.env.example` to `.env` and fill in the values, then restart `bun run dev`.

## Checks

```bash
bunx tsc --noEmit
bun run lint
bun run build
```
