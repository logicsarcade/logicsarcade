import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: true, // lets Lighthouse / DevTools map minified code to source
  // /favicon.ico is served from the /icons folder (see app/api/favicon/route.ts)
  async rewrites() {
    return [{ source: "/favicon.ico", destination: "/api/favicon" }];
  },
  async redirects() {
    return [
      {
        source: "/book",
        destination: "/quote",
        permanent: true,
      },
      {
        source: "/book/confirmation",
        destination: "/quote/confirmation",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
