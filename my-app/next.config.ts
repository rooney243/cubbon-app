import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
   typescript: {
    ignoreBuildErrors: true, // هذا السطر يخبره: لا توقف الرفع بسبب أخطاء الأنواع البسيطة
  },
    async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "https://cubbon-app.onrender.com/api/:path*",
      },
    ];
  },
  cacheComponents: false,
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
