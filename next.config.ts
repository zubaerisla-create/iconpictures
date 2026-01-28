/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
        port: '',
        pathname: '/**',
      },
      // ── Add this block ──
      {
        protocol: 'https',
        hostname: 'shorturl.at',
        port: '',
        pathname: '/**',
      },
      // Optional: also allow the final redirected domain if you know it
      // (e.g. if it redirects to imgur, unsplash, etc.)
    ],
  },
};

module.exports = nextConfig;