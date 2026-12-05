import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "thecodebreakers2k25.vercel.app",
        pathname: "/team/**",
      },
    ],
  },
};

export default nextConfig;
