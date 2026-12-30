import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  trailingSlash: true,
  turbopack: {
    // Ada package-lock.json di home directory; tanpa ini Next.js
    // meng-watch seluruh /Users/rutherford dan halaman lain stuck di compiling.
    root: path.join(__dirname),
  },
  allowedDevOrigins: ["192.168.1.*"],
};

export default nextConfig;
