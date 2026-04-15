import type { NextConfig } from "next";

// In development Strapi runs on localhost, which Next.js's image optimizer blocks
// as a private IP (SSRF protection). Setting unoptimized:true in dev lets the
// browser load images directly from the source URL instead of going through
// /_next/image. Production uses a real domain so optimization applies normally.
const isDev = process.env.NODE_ENV === "development";
const strapiPublicUrl = process.env.NEXT_PUBLIC_STRAPI_URL;

const strapiHostname = (() => {
  if (!strapiPublicUrl) return undefined;
  try {
    return new URL(strapiPublicUrl).hostname;
  } catch {
    return undefined;
  }
})();

const nextConfig: NextConfig = {
  // Use cheaper source maps in dev — full source maps balloon memory by ~1 GB
  ...(isDev && {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    webpack: (config: any) => {
      config.devtool = 'eval-cheap-source-map';
      return config;
    },
  }),
  images: {
    // Skip the /_next/image proxy in development to avoid the
    // "resolved to private ip" error for localhost:1337 Strapi uploads.
    unoptimized: isDev,

    // These apply in production (when unoptimized is false):
    formats: ["image/avif", "image/webp"],
    qualities: [10, 20, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    remotePatterns: [
      ...(strapiHostname
        ? [
            {
              protocol: "https" as const,
              hostname: strapiHostname,
              pathname: "/uploads/**",
            },
          ]
        : []),
      {
        protocol: "https",
        hostname: "alterfun-cms-server-production.up.railway.app",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "**.up.railway.app",
        pathname: "/uploads/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/uploads/**",
      },
    ],
  },
};

export default nextConfig;
