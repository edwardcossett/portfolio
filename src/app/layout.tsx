import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Providers } from '@/components/Providers';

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
          <nav className="fixed top-0 w-full z-50 bg-[var(--background)]/80 backdrop-blur-md border-b border-[var(--border-color)]">
            <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-end">
              <div className="flex items-center space-x-6 text-sm font-mono">
                <Link href="/" className="text-[var(--text-muted)] hover:text-[var(--accent-color)] transition-colors">Home</Link>
                <Link href="/experience" className="text-[var(--text-muted)] hover:text-[var(--accent-color)] transition-colors">Experience</Link>
                <Link href="/projects" className="text-[var(--text-muted)] hover:text-[var(--accent-color)] transition-colors">Projects</Link>
                <Link href="/skills" className="text-[var(--text-muted)] hover:text-[var(--accent-color)] transition-colors">Skills</Link>
                <div className="pl-4 border-l border-[var(--border-color)]">
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </nav>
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
