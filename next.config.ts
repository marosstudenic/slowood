import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Riqmi CMS cover/content images are served from the deployment's Convex
    // storage host (https://<deployment>.convex.cloud/api/storage/...).
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.convex.cloud",
        pathname: "/api/storage/**",
      },
    ],
  },
};

export default nextConfig;
