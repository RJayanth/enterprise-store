/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Keeps static export active for high-performance Vercel hosting
  images: {
    unoptimized: true,
  },
};

export default nextConfig;