/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  outputFileTracingRoot: process.cwd(),
  output: 'standalone',
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
