import type { NextConfig } from "next";

// Standalone output is only needed for the Docker image. Building it locally on
// Windows fails while copying pnpm symlinks, so make it opt-in.
const nextConfig: NextConfig = {
  ...(process.env.BUILD_STANDALONE === "1"
    ? { output: "standalone" as const }
    : {}),
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
