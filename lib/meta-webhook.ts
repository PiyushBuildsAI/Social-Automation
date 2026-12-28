import { createHash, createHmac, timingSafeEqual } from "node:crypto";

/**
 * Meta webhook helpers for Facebook Messenger, Instagram messaging and
 * Instagram/Facebook comments. Kept free of Next.js imports so it can be
 * tested directly.
 */

export type MetaEventKind =
  | "messenger.message"
  | "messenger.postback"
  | "facebook.comment"
  | "instagram.message"
  | "instagram.postback"
  | "instagram.comment";

export interface MetaEvent {
  kind: MetaEventKind;
  /** Stable key used to drop webhook retries and duplicate deliveries. */
  dedupeKey: string;
  timestamp: number;
  recipientId: string;
  senderId: string;
  senderName?: string;
  text?: string;
  postId?: string;
  commentId?: string;
  mediaId?: string;
  pageId?: string;
}

export interface MetaWebhookSummary {
  received: number;
  processed: number;
  duplicates: number;
  ignored: number;
  kinds: MetaEventKind[];
}

/** How long a processed event key stays in memory. */
const DEDUPE_TTL_MS = 24 * 60 * 60 * 1000;
const DEDUPE_MAX_ENTRIES = 10_000;

type DedupeStore = Map<string, number>;

// Survive dev HMR reloads and keep one store per server process.
const globalStore = globalThis as typeof globalThis & {
  __automateMetaWebhookSeen?: DedupeStore;
};

function dedupeStore(): DedupeStore {
  if (!globalStore.__automateMetaWebhookSeen) {
    globalStore.__automateMetaWebhookSeen = new Map();
  }
  return globalStore.__automateMetaWebhookSeen;
}

function rememberEvent(key: string, now = Date.now()): boolean {
  const store = dedupeStore();
  const existing = store.get(key);
  if (existing !== undefined && now - existing < DEDUPE_TTL_MS) {
    return false;
  }
  store.delete(key);
  store.set(key, now);

  if (store.size > DEDUPE_MAX_ENTRIES) {
    for (const [storedKey, seenAt] of store) {
      if (now - seenAt >= DEDUPE_TTL_MS) store.delete(storedKey);
    }
    // Still too large: drop the oldest entries (Map keeps insertion order).
    while (store.size > DEDUPE_MAX_ENTRIES) {
      const oldest = store.keys().next().value;
      if (oldest === undefined) break;
      store.delete(oldest);
    }
  }
  return true;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return isRecord(value) ? value : null;
}

function asArray(value: unknown): unknown[] {
  return Array.isArray(value) ? value : [];
}

function asString(value: unknown): string | undefined {
  return typeof value === "string" ? value : undefined;
}

function asNumber(value: unknown): number | undefined {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return undefined;
}

/** Milliseconds from a Meta timestamp (seconds, ms, or ISO-like date string). */
function timestampOf(value: unknown): number {
  const parsed = asNumber(value);
  if (parsed && parsed > 0) return parsed < 1e12 ? parsed * 1000 : parsed;
  if (typeof value === "string") {
    // Meta comment dates look like "2026-12-28T10:00:00+0000".
    const date = Date.parse(value.replace(/([+-]\d{2})(\d{2})$/, "$1:$2"));
    if (!Number.isNaN(date)) return date;
  }
  return 0;
}

function hashParts(parts: unknown[]): string {
  return createHash("sha256").update(JSON.stringify(parts)).digest("hex");
}

function senderIdentity(from: Record<string, unknown> | null): {
  id: string;
  name?: string;
} {
  if (!from) return { id: "" };
  const id = asString(from.id) ?? asString(from.user_id) ?? "";
  const name = asString(from.username) ?? asString(from.name);
  return name ? { id, name } : { id };
}

function parseMessagingEntry(
  platform: "messenger" | "instagram",
  entryId: string | undefined,
  entry: Record<string, unknown>,
): MetaEvent[] {
  const events: MetaEvent[] = [];

  for (const raw of asArray(entry.messaging)) {
    const messaging = asRecord(raw);
    if (!messaging) continue;
    const sender = asRecord(messaging.sender);
    const recipient = asRecord(messaging.recipient);
    const senderId = asString(sender?.id) ?? "";
    const recipientId = asString(recipient?.id) ?? entryId ?? "";
    const timestamp = timestampOf(messaging.timestamp);
    const message = asRecord(messaging.message);
    const postback = asRecord(messaging.postback);

    if (message) {
      // Echoes are our own outgoing messages; read/delivery receipts carry no message.
      if (message.is_echo === true) continue;
      const mid = asString(message.mid);
      const text = asString(message.text);
      events.push({
        kind: platform === "messenger" ? "messenger.message" : "instagram.message",
        dedupeKey: mid
          ? `message:${mid}`
          : `message:${hashParts([platform, senderId, recipientId, timestamp, text ?? "", message.attachments ?? null])}`,
        timestamp,
        senderId,
        recipientId,
        text,
        pageId: platform === "messenger" ? entryId : undefined,
      });
      continue;
    }

    if (postback) {
      const payload = asString(postback.payload) ?? "";
      const title = asString(postback.title);
      events.push({
        kind: platform === "messenger" ? "messenger.postback" : "instagram.postback",
        dedupeKey: `postback:${hashParts([platform, senderId, recipientId, timestamp, payload])}`,
        timestamp,
        senderId,
        recipientId,
        text: title ?? payload,
        pageId: platform === "messenger" ? entryId : undefined,
      });
    }
  }

  return events;
}

function parseInstagramComment(
  entryId: string | undefined,
  value: Record<string, unknown>,
): MetaEvent | null {
  const commentId = asString(value.id);
  const from = asRecord(value.from);
  const identity = senderIdentity(from);
  const media = asRecord(value.media);
  if (!commentId) return null;

  return {
    kind: "instagram.comment",
    dedupeKey: `comment:instagram:${commentId}`,
    timestamp: timestampOf(value.created_time ?? value.timestamp),
    senderId: identity.id,
    senderName: identity.name,
    recipientId: entryId ?? "",
    text: asString(value.text),
    postId: asString(value.post_id) ?? asString(media?.id),
    mediaId: asString(media?.id),
    commentId,
  };
}

function parseFacebookComment(
  entryId: string | undefined,
  value: Record<string, unknown>,
): MetaEvent | null {
  const commentId = asString(value.comment_id) ?? asString(value.id);
  const from = asRecord(value.from);
  const identity = senderIdentity(from);
  if (!commentId) return null;

  return {
    kind: "facebook.comment",
    dedupeKey: `comment:facebook:${commentId}`,
    timestamp: timestampOf(value.created_time),
    senderId: identity.id,
    senderName: identity.name,
    recipientId: entryId ?? "",
    text: asString(value.message) ?? asString(value.text),
    postId: asString(value.post_id),
    commentId,
    pageId: entryId,
  };
}

function parseEntry(entryValue: unknown, objectType: string): MetaEvent[] {
  const entry = asRecord(entryValue);
  if (!entry) return [];
  const entryId = asString(entry.id);
  const events: MetaEvent[] = [];

  if (objectType === "page" || objectType === "instagram") {
    events.push(
      ...parseMessagingEntry(objectType === "page" ? "messenger" : "instagram", entryId, entry),
    );
  }

  for (const rawChange of asArray(entry.changes)) {
    const change = asRecord(rawChange);
    if (!change) continue;
    const field = asString(change.field);
    const value = asRecord(change.value);
    if (!field || !value) continue;

    if (objectType === "instagram" && field === "comments") {
      const event = parseInstagramComment(entryId, value);
      if (event) events.push(event);
      continue;
    }

    if (objectType === "page" && (field === "feed" || field === "comments")) {
      // Page feed webhooks also carry reactions and likes; only handle comments.
      if (field === "feed" && asString(value.item) !== "comment") continue;
      const event = parseFacebookComment(entryId, value);
      if (event) events.push(event);
    }
  }

  return events;
}

/** Extract supported events from a Meta webhook payload. */
export function parseMetaWebhookPayload(payload: unknown): MetaEvent[] {
  const root = asRecord(payload);
  if (!root) return [];
  const objectType = asString(root.object) ?? "";
  const events: MetaEvent[] = [];
  for (const entry of asArray(root.entry)) {
    events.push(...parseEntry(entry, objectType));
  }
  return events;
}

/** Verify `X-Hub-Signature-256: sha256=<hex>` against the raw request body. */
export function isValidMetaSignature(
  rawBody: string,
  signatureHeader: string | null,
  appSecret: string,
): boolean {
  if (!signatureHeader || !appSecret) return false;
  const match = /^sha256=([0-9a-f]{64})$/i.exec(signatureHeader.trim());
  if (!match) return false;
  const expected = createHmac("sha256", appSecret).update(rawBody, "utf8").digest();
  const provided = Buffer.from(match[1], "hex");
  if (expected.length !== provided.length) return false;
  return timingSafeEqual(expected, provided);
}

/** Constant-time compare, used for the GET verification token. */
export function tokensMatch(provided: string, expected: string): boolean {
  if (!provided || !expected) return false;
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

/**
 * Handle a verified webhook payload.
 *
 * Events are deduplicated in memory and logged with IDs only (no message text).
 * This is the single place to plug in inbox/lead storage later.
 */
export function handleMetaWebhook(payload: unknown): MetaWebhookSummary {
  const events = parseMetaWebhookPayload(payload);
  const root = asRecord(payload);
  const documentedEntries = asArray(root?.entry).length;
  const summary: MetaWebhookSummary = {
    received: events.length,
    processed: 0,
    duplicates: 0,
    ignored: 0,
    kinds: [],
  };
  if (documentedEntries === 0) summary.ignored = 1;

  for (const event of events) {
    try {
      if (!rememberEvent(event.dedupeKey)) {
        summary.duplicates += 1;
        continue;
      }
      summary.processed += 1;
      summary.kinds.push(event.kind);
      console.info("[meta-webhook] event", {
        kind: event.kind,
        senderId: event.senderId,
        recipientId: event.recipientId,
        postId: event.postId,
        commentId: event.commentId,
        mediaId: event.mediaId,
        timestamp: event.timestamp,
        hasText: Boolean(event.text),
      });
    } catch (error) {
      summary.ignored += 1;
      console.error("[meta-webhook] event failed", {
        kind: event.kind,
        error: error instanceof Error ? error.message : "unknown error",
      });
    }
  }

  return summary;
}
