import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 100],
    remotePatterns: [
      { protocol: "https", hostname: "taplink.st" },
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "wonderfuljainism.in" },
    ],
  },
};

export default nextConfig;
