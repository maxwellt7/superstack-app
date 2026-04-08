/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  reactStrictMode: true,
  async rewrites() {
    return [
      {
        source: "/apps/:path*",
        destination: "/:path*",
      },
    ];
  },
  // Manual contentlayer2 webpack alias (replaces withContentlayer wrapper
  // which is incompatible with Next.js 15+ due to Html import in _document)
  webpack: (config) => {
    config.resolve.alias["contentlayer/generated"] =
      require("path").resolve(process.cwd(), ".contentlayer/generated");
    return config;
  },
};

module.exports = nextConfig;
