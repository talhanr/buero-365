/** @type {import('next').NextConfig} */
require('dotenv').config();

const { i18n } = require("./next-i18next.config");

const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: "/nextapi/:path*",
        destination: "/api/:path*",
      },
    ];
  },
  i18n,
  images: {
    domains: ["*"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*",
      },
    ],
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Exclude fs module from @react-pdf/pdfkit
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
      };
      // config.resolve.alias["linebreak"] = require.resolve("linebreak");
    }
    return config;
  },
};

module.exports = nextConfig;
