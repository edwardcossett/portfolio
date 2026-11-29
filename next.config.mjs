/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
<<<<<<< HEAD
};
=======
  trailingSlash: true, // Required for GitHub Pages compatibility
}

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
>>>>>>> 01f25fb0137d7a4122c8bb684bb883a42f829415

export default nextConfig;