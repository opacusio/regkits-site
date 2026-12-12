import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  // Export every route as directory/index.html so URLs work identically on
  // Cloudflare Pages (with or without trailing slash) and any other static host.
  trailingSlash: true,
  /* config options here */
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
