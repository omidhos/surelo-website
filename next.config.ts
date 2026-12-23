import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  images: {
    deviceSizes: [360, 480, 640, 768, 960, 1200, 1440, 1920],
    qualities: [75, 85],
  },
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ...(!process.env.SITE_URL?.startsWith("https://") || process.env.BRANCH === "develop" ||
          process.env.VERCEL_GIT_COMMIT_REF === "develop" || process.env.CONTEXT === "deploy-preview" ||
          process.env.CONTEXT === "branch-deploy" || process.env.VERCEL_ENV === "preview"
          ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]
          : []),
      ],
    }];
  },
};

export default config;
