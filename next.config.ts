import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  
  reactStrictMode: false,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'buybackart-s3-media-storage.s3.ap-south-1.amazonaws.com',
        pathname: '/static/extras/**',
      },
      {
        protocol: 'https',
        hostname: 'buybackart-s3-media-storage.s3.amazonaws.com',
        pathname: '/static/**',
      },
      {
        protocol: 'https',
        hostname: 'sellnservice-s3-prod.s3.ap-south-1.amazonaws.com',
        pathname: '/media/**',
      },
      {
        protocol: 'https',
        hostname: 'sellnservice-s3-prod.s3.amazonaws.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'd3foi87d13rx8j.cloudfront.net',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;