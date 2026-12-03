import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/the-gap",
        destination: "/education-location",
        permanent: false,
      },
      {
        source: "/the-making",
        destination: "/wages",
        permanent: false,
      },
      {
        source: "/the-rebuild",
        destination: "/legal-system",
        permanent: false,
      },
    ];
  },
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
