import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.cdninstagram.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.fbcdn.net',
        pathname: '/**',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/treatments/facials',
        destination: '/clinical-facials',
        permanent: true,
      },
      {
        source: '/treatments/medi-facials',
        destination: '/clinical-facials',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
