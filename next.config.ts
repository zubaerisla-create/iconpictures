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
      {
        protocol: 'https',
        hostname: 'shorturl.at',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // Fix the rewrite configuration
  async rewrites() {
    return [
      {
        source: '/api/auth/:path*',
        destination: 'https://api.mymedpal.wasikahmed.com/api/auth/:path*',
      },
      {
        source: '/api/:path*',
        destination: 'https://api.mymedpal.wasikahmed.com/api/:path*',
      },
    ];
  },
};

module.exports = nextConfig;
