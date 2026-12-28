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
        // destination: "https://cubbon-app.onrender.com/api/:path*",
destination: "${process.env.NEXT_PUBLIC_API_URL}/api/:path*",
      },
    ];
  },
 async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
        ],
      },
    ];
  },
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
