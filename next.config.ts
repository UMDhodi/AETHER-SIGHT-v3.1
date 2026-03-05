import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {},
  webpack: (config) => {
    config.resolve.fallback = { fs: false, Buffer: false, http: false, https: false, zlib: false };
    return config;
  },
};

export default nextConfig;
