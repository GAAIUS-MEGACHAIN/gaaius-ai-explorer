// Added to silence Next.js workspace root warning
export const turbopack = {
  root: __dirname,
};
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  outputFileTracingRoot: __dirname,
  /* config options here */
};

export default nextConfig;
