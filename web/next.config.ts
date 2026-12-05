import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: plain HTML/CSS/JS, no server (Round 1 rules).
  output: "export",
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
