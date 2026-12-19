import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["[::1]", "127.0.0.1", "192.168.29.185"],
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
