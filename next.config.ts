import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Performance: compress responses from the Node.js server
  compress: true,

  // Performance: remove X-Powered-By header
  poweredByHeader: false,
};

export default nextConfig;
