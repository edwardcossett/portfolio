"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/education", label: "Education" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/" || pathname === "";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Nav() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-[var(--background)]/80 backdrop-blur-md border-b border-[var(--border-color)]">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between sm:justify-end">
        <span className="sm:hidden font-mono text-sm font-bold tracking-tight text-[var(--text-main)]">
          EDWARD<span className="text-[var(--accent-color)]">_</span>COSSETT
        </span>

        <div className="hidden sm:flex items-center gap-6 text-sm font-mono">
          {links.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors whitespace-nowrap ${
                  active
                    ? "text-[var(--accent-color)]"
                    : "text-[var(--text-muted)] hover:text-[var(--accent-color)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pl-4 border-l border-[var(--border-color)]">
            <ThemeToggle />
          </div>
        </div>

        <div className="flex sm:hidden items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--border-color)] text-[var(--text-main)] hover:text-[var(--accent-color)] hover:border-[var(--accent-color)] transition-colors"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav-menu"
          className="sm:hidden border-t border-[var(--border-color)] bg-[var(--background)]/95 backdrop-blur-md"
        >
          <div className="flex flex-col py-2 font-mono text-sm">
            {links.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-3 border-b border-[var(--border-color)]/50 last:border-b-0 transition-colors ${
                    active
                      ? "text-[var(--accent-color)]"
                      : "text-[var(--text-muted)] hover:text-[var(--accent-color)]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}
