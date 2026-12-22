import type { NextConfig } from "next";

/** GitHub Pages serves this project from /portfolio. */
const basePath = process.env.NODE_ENV === "production" ? "/portfolio" : "";

const config: NextConfig = {
  output: "export",
  devIndicators: false,
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  turbopack: { root: __dirname },
};

export default config;
