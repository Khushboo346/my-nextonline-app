import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static.naukimg.com",
      },
      {
        protocol: "https",
        hostname: "img.naukimg.com",
      },
    ],
  },
};
export const images = {
  domains: ["static.naukimg.com", "img.naukimg.com"],
};

export default nextConfig;
