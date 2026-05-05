import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['172.23.68.192'],

  experimental: {
    turbopack: {
      root: '../../',
    },
  },
};

export default nextConfig;
