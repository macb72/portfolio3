import type { NextConfig } from "next";

const isGHPages = process.env.GITHUB_ACTIONS === "true";

const basePath = isGHPages ? "/portfolio3" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: isGHPages ? "/portfolio3/" : "",
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
