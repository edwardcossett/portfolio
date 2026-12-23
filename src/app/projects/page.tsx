import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { data } from '@/lib/data';

export default function Projects() {
  const { projects } = data;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="workbench-frame">
        <header className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Projects</h1>
          <p className="text-[var(--text-muted)]">A gallery of my most significant work and agentic systems.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div key={project.slug} className="workbench-card group p-6 rounded-xl relative flex flex-col">
              <h2 className="text-2xl font-bold mb-2 group-hover:text-[var(--accent-color)] transition">
                <Link
                  href={`/projects/${project.slug}`}
                  className="after:absolute after:inset-0 focus:outline-none"
                >
                  {project.name}
                </Link>
              </h2>
              <div className="text-sm font-semibold text-[var(--chip-text)] bg-[var(--chip-bg)] px-3 py-1 rounded inline-block mb-2 border border-[var(--chip-border)] self-start">
                {project.role}
              </div>
              <p className="text-[var(--text-muted)] mb-4 text-sm">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="px-2 py-1 bg-[var(--chip-bg)] rounded text-xs text-[var(--chip-text)] border border-[var(--chip-border)]">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="relative z-10 mt-auto pt-4 flex items-center">
                <Link
                  href={`/projects/${project.slug}`}
                  className="workbench-action workbench-action-primary group/details"
                >
                  View Details
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform group-hover/details:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
