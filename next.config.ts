import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/capstone_project',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
