import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Enable gzip/brotli compression for all responses
  compress: true,

  turbopack: {
    // Set the Turbopack root directory explicitly to silence warnings about
    // incorrect root inference caused by lockfiles in parent directories.
    root: path.resolve(import.meta.dirname || process.cwd()),
  },

  experimental: {
    /**
     * Inline critical CSS into the HTML document instead of a blocking
     * <link> stylesheet. Since this site uses Tailwind (atomic CSS),
     * the resulting CSS is compact, making inlining a net win for FCP/LCP.
     *
     * Trade-off: first-time visitor wins vs. returning visitor cache miss.
     * Appropriate here since this is a studio marketing site where first
     * impressions matter most.
     */
    inlineCss: true,

    /**
     * cssChunking: true (default) merges CSS files to minimise HTTP round-trips.
     */
    cssChunking: true,
  },

  images: {
    formats: ["image/avif", "image/webp"],
    // Cover common mobile, tablet, laptop, and desktop breakpoints
    deviceSizes: [375, 430, 768, 1024, 1280, 1440, 1920, 2560],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    // Allow 12h stale-while-revalidate in the image cache
    minimumCacheTTL: 60 * 60 * 12,
    // Allow YouTube thumbnail images (used in work section)
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
        pathname: "/vi/**",
      },
    ],
  },

  async headers() {
    return [
      // Security headers for all routes
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      // Long-lived immutable cache for Next.js static chunk assets
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      // Moderate cache for public static image/font files
      // (Next.js static chunks already handled by the rule above)
      {
        source: "/:path*.webp",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/:path*.png",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/:path*.jpg",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
    ];
  },
};

export default nextConfig;
