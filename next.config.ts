import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // CMS-hosted images (homepage icons, banners, etc.)
    remotePatterns: [new URL("https://cms.mountaintrailnepal.com/wp-content/uploads/**")],
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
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
