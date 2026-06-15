import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "@fortawesome/react-fontawesome"],
  },
  turbopack: {
    root: path.resolve(__dirname),
    resolveAlias: {
      "@assets": path.resolve(__dirname, "attached_assets"),
      "@lib": path.resolve(__dirname, "lib"),
      "@shared": path.resolve(__dirname, "shared"),
    },
  },
  outputFileTracingIncludes: {
    "/api/contact": ["./lib/email-templates/**/*"],
    "/api/hire-talent": ["./lib/email-templates/**/*"],
    "/api/join-us": ["./lib/email-templates/**/*"],
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@assets": path.resolve(__dirname, "attached_assets"),
      "@lib": path.resolve(__dirname, "lib"),
      "@shared": path.resolve(__dirname, "shared"),
    };
    return config;
  },
};

export default nextConfig;
