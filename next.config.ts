import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.pravatar.cc',
      },
      {
        protocol: 'https',
        hostname: 'avatarfiles.alphacoders.com',
      },
      {
        protocol: 'https',
        hostname: 'img.freepik.com',  // Додаємо Freepik
      },
    ],
  },
};

export default nextConfig;
