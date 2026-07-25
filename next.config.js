/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // App icons/splash can exceed the 1MB default for server actions.
    serverActions: { bodySizeLimit: '8mb' },
  },
};
module.exports = nextConfig;
