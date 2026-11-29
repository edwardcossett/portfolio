/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  trailingSlash: true, // Required for GitHub Pages compatibility
};

// Redirect all routes to index.html (SPA routing support)
export async function redirects() {
  return [
    {
      source: '/:path*',
      destination: '/index.html',
      has: [
        { type: 'host', value: '(?:www\\.)?edwardcossett\\.github\\.io' },
      ],
    },
    {
      source: '/:path*',
      destination: '/index.html',
      has: [
        { type: 'host', value: '(?:www\\.)?portfolio\\.edwardcossett\\.com' },
      ],
    },
  ]
}

export default nextConfig;
