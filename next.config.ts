import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Makes a small server that carries the few packages it needs. Build it on the kind of system that will run it.
  output: "standalone",
  poweredByHeader: false,
  headers: () => [
    {
      source: "/:path*",
      headers: [
        // No other site may show our page inside its own.
        { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
        { key: "X-Content-Type-Options", value: "nosniff" },
      ],
    },
  ],
};

export default nextConfig;
