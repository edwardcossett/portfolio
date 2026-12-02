/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  output: 'export',
  // GitHub project pages are served from /<repo>/, so every asset URL needs that prefix.
  basePath,
  images: {
    unoptimized: true,
  },
  trailingSlash: true, // Emit folder/index.html so GitHub Pages resolves clean URLs
};

export default nextConfig;
