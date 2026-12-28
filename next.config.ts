import type { NextConfig } from "next";

const isMobileExport = process.env.MOBILE_EXPORT === "1";

const nextConfig: NextConfig = {
  /* config options here */
  output: isMobileExport ? "export" : "standalone",
  ...(isMobileExport ? { images: { unoptimized: true } } : {}),
  allowedDevOrigins: ["*.trycloudflare.com"],
  logging: {
    // Webhook requests carry the verify token or event data in the URL/body.
    // Keep them out of the dev request log.
    incomingRequests: { ignore: [/^\/api\/webhooks\/meta(?:\?|$)/] },
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: !isMobileExport,
  partialPrefetching: !isMobileExport,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
