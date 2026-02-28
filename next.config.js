/** @type {import('next').NextConfig} */
const nextConfig = {
  // Required for static export (Netlify / GitHub Pages / CDN hosting)
  output: "export",

  // Prevent build failure due to linting
  eslint: {
    ignoreDuringBuilds: true,
  },

  // Required when using static export with next/image
  images: {
    unoptimized: true,
  },

  // Optional but recommended for static hosting
  trailingSlash: true,
};

module.exports = nextConfig;
