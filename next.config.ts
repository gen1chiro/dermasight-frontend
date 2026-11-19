import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Add ip to check on mobile. remove if needed
  // ngrok used to test on mobile as navigator.mediaDevices.getUserMedia() on unsecure networks
  allowedDevOrigins: [
    '192.168.1.13',
    '192.168.1.28',
    '*.ngrok-free.dev'
  ],
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
};

export default nextConfig;
