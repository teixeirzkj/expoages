import path from "node:path";
import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "no-referrer" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

// Cloudflare (OpenNext 1.20) ainda não suporta Cache Components/PPR: no build para a
// Cloudflare (CF_BUILD=1, ver scripts/cf-build.mjs) eles ficam desligados. Na Vercel nada muda.
const onCloudflare = process.env.CF_BUILD === "1";

const nextConfig: NextConfig = {
  cacheComponents: !onCloudflare,
  partialPrefetching: !onCloudflare,
  poweredByHeader: false,
  turbopack: {
    root: path.resolve(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
