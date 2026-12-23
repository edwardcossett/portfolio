import Link from 'next/link';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import type { Project } from '@/lib/data';

type ProjectLinkProps = {
  project: Project;
  variant?: 'primary' | 'ghost';
};

export function ProjectLink({ project, variant = 'ghost' }: ProjectLinkProps) {
  const buttonClass = `workbench-action ${
    variant === 'primary' ? 'workbench-action-primary' : ''
  }`;

  if (project.selfReferencing) {
    return (
      <div className="inline-flex flex-col items-start gap-1.5">
        <Link
          href="/"
          className={buttonClass}
          title="// A glitch in the Matrix: this project is the site you're already on. Clicking opens the home page."
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          View Project (Déjà Vu)
        </Link>
        <p className="text-xs text-[var(--accent-color)] italic md:hidden">
          // A glitch in the Matrix: this project is the site you&apos;re already on. Clicking opens the home page.
        </p>
      </div>
    );
  }

  if (!project.link) return null;

  return (
    <a
      href={project.link}
      className={buttonClass}
      target="_blank"
      rel="noopener noreferrer"
    >
      View Project Website
      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
    </a>
  );
}
