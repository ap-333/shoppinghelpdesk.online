import type { NextConfig } from "next";

// Static export for GitHub Pages. Security headers must be set at the host/CDN level.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: { optimizePackageImports: ["lucide-react"] },
};

export default nextConfig;
