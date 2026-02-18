/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['images.unsplash.com', 'github.com'],
  },
  experimental: {
    optimizeCss: true,
  },
}

module.exports = nextConfig
