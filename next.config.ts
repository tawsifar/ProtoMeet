import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // AVIF first (about 20–30% smaller than WebP); browsers without it get WebP.
  images: { formats: ["image/avif", "image/webp"] },
  // Import only the icons and motion pieces each page uses.
  experimental: { optimizePackageImports: ["@phosphor-icons/react", "motion"] },
  cacheComponents: true,
  partialPrefetching: true,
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
