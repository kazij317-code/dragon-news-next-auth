/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  // // (11)st
  // images: {
  //   remotePatterns: [
  //     {
  //       protocol: 'https',
  //       hostname: 'assets.example.com',
  //       port: '',
  //       pathname: '/account123/**',
  //     },
  //   ],
  // },
  // // (11)en
  // (12)st
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
        port: '',
      },
    ],
  },
  // (12)en then in NewsCard.jsx file
  
};

export default nextConfig;
