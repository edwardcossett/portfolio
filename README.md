# Portfolio - Edward Cossett

A high-tech workbench portfolio website built with **Next.js**, **Tailwind CSS**, and **TypeScript**.

## Aesthetic
- **High-Tech Workbench** (Tech Blue `#003087`, Tech Red `#CB333B`, precision blueprint ambient glows, and tactile hardware styling).
- **Dual Mode**: iOS-style toggle switch supporting Light (Blue) and Dark (Red) modes.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deploy to GitHub Pages ✅

This repository is configured for automatic deployment to GitHub Pages. Every push to the `master` branch will trigger a build and deploy to:

- **https://edwardcossett.github.io/** (default GitHub Pages subdomain)
- Or your custom domain: `portfolio.edwardcossett.com` (set in `vercel.json`)

### How It Works

1. Push changes to the `master` branch
2. GitHub Actions automatically builds your Next.js app
3. Deployed as static files to GitHub Pages
4. No manual deployment needed! 🚀

### Custom Domain Setup

To use your own domain (`portfolio.edwardcossett.com`):

1. Add CNAME record in DNS pointing to `portfolio-edwardcossett-com.github.io`
2. Update DNS provider's A record for subdomain
3. GitHub Pages will verify within 24 hours

See [Vercel documentation](https://vercel.com/docs/deployments/how-to-guides/hosting-your-site-on-github-pages#how-to-add-a-custom-domain) for detailed domain setup instructions.

## Build for Production
```bash
npm run build
```
