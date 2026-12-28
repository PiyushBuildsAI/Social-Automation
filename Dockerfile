# syntax=docker/dockerfile:1

# ---- Dependencies -----------------------------------------------------------
FROM oven/bun:1.3.13 AS deps
WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

# ---- Build ------------------------------------------------------------------
FROM node:24-bookworm-slim AS builder
WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# No .env is copied into the image. NEXT_PUBLIC_* values must be supplied at
# build time if they differ from the same-origin default.
# Run Next's build script with Node (the Bun image's bundled "node" fallback
# is Bun itself, which breaks Turbopack page-data collection).
RUN ./node_modules/.bin/next build

# Generate the Better Auth SQLite schema from the installed better-auth version.
RUN node scripts/docker-auth-schema.mjs /tmp/docker-auth-schema.db /app/docker-auth-schema.sql

# ---- Runtime ----------------------------------------------------------------
FROM node:24-bookworm-slim AS runner
WORKDIR /app

ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0 \
    AUTH_DB_FILE=/app/data/automate.auth.db

RUN groupadd --system --gid 1001 nodejs \
 && useradd --system --uid 1001 --gid nodejs nextjs

COPY --from=builder --chown=nextjs:nodejs /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
COPY --from=builder --chown=nextjs:nodejs /app/docker-auth-schema.sql ./docker-auth-schema.sql
COPY --from=builder --chown=nextjs:nodejs /app/scripts/docker-init-db.mjs ./scripts/docker-init-db.mjs

RUN mkdir -p /app/data && chown -R nextjs:nodejs /app/data

USER nextjs
EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/api/auth/ok').then((r) => { if (!r.ok) process.exit(1); }).catch(() => process.exit(1));"

CMD ["sh", "-c", "node /app/scripts/docker-init-db.mjs && exec node server.js"]
