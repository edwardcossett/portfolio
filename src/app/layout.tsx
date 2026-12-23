import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/components/Providers';
import { Nav } from '@/components/Nav';

export const metadata: Metadata = {
  title: 'Edward Cossett | Intelligent Automation Engineer',
  description: 'Portfolio of Edward Cossett - Agentic Systems, AI Workflows & Browser Automation.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <Providers>
          <Nav />
          <main className="pt-20 min-h-screen">
            {children}
          </main>
          <footer className="py-10 border-t border-[var(--border-color)] text-center text-sm font-mono text-[var(--text-muted)]">
            © {new Date().getFullYear()} Edward Cossett // ALL SYSTEMS OPERATIONAL
          </footer>
        </Providers>
      </body>
    </html>
  );
}
