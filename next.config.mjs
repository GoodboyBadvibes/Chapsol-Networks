/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow production checks alongside an active local development server.
  distDir: process.env.CHAPSOL_BUILD_DIR || '.next',
};

export default nextConfig;
