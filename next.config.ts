import type { NextConfig } from "next";

/**
 * Fully static build: `npm run build` writes a self-contained site to /out
 * that can be hosted on Vercel, Netlify, Cloudflare Pages, GitHub Pages or
 * any static file host. No server or database is required.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
