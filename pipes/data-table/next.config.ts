import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@oryn/js"],
  webpack: (config, { isServer }) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@oryn/js": isServer
        ? "@oryn/js/dist/node.js"
        : "@oryn/js/dist/browser.js",
    };
    return config;
  },
  devIndicators: {
    buildActivity: false,
    appIsrStatus: false,
  },
};

export default nextConfig;
