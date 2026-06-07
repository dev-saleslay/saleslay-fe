import type { NextConfig } from "next";

const BACKEND_URL = process.env.INTERNAL_API_URL ?? "http://localhost:3001";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  /**
   * Proxy all /api/* calls to the backend (saleslay-be on port 3001).
   * This keeps everything same-origin for the browser so cookies are
   * forwarded automatically — no CORS headers needed.
   */
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${BACKEND_URL}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;
