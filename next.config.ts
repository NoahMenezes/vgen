import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  turbopack: {
    // Set the Turbopack root directory explicitly to silence warnings about 
    // incorrect root inference caused by lockfiles in parent directories.
    root: path.resolve(import.meta.dirname || process.cwd()),
  },
};

export default nextConfig;

