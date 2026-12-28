import {
  handleMetaWebhook,
  isValidMetaSignature,
  tokensMatch,
} from "@/lib/meta-webhook";

const textResponse = (body: string, status: number) =>
  new Response(body, { status, headers: { "content-type": "text/plain; charset=utf-8" } });

/**
 * GET /api/webhooks/meta — Meta webhook verification handshake.
 * Meta sends hub.mode=subscribe, hub.verify_token and hub.challenge.
 */
export function GET(request: Request) {
  const url = new URL(request.url);
  const mode = url.searchParams.get("hub.mode");
  const token = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge");
  const expectedToken = process.env.META_WEBHOOK_VERIFY_TOKEN;

  if (!expectedToken) {
    return textResponse("Webhook verify token is not configured", 500);
  }
  if (mode !== "subscribe" || !token || !tokensMatch(token, expectedToken)) {
    return textResponse("Forbidden", 403);
  }
  if (!challenge) {
    return textResponse("Missing hub.challenge", 400);
  }
  return textResponse(challenge, 200);
}

/**
 * POST /api/webhooks/meta — receive Messenger, Instagram messaging and comment
 * events. Every request must carry a valid X-Hub-Signature-256 header.
 */
export async function POST(request: Request) {
  const appSecret = process.env.META_APP_SECRET;
  if (!appSecret) {
    return textResponse("Meta app secret is not configured", 500);
  }

  const rawBody = await request.text();
  const signature = request.headers.get("x-hub-signature-256");
  if (!isValidMetaSignature(rawBody, signature, appSecret)) {
    return textResponse("Invalid signature", 401);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return textResponse("Invalid JSON", 400);
  }

  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    return textResponse("Invalid payload", 400);
  }

  const summary = handleMetaWebhook(payload);
  console.info("[meta-webhook] summary", summary);
  return textResponse("EVENT_RECEIVED", 200);
}
