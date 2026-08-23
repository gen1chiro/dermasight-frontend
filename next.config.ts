import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Add ip to check on mobile. remove if needed
  allowedDevOrigins: ['192.168.1.11'],
};

export default nextConfig;
