import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: plain HTML/CSS/JS, no server (Round 1 rules).
  output: "export",
  // Every route becomes a folder with index.html, so direct loads work on any static host.
  trailingSlash: true,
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
