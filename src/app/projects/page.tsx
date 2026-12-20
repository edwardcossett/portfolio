import Link from 'next/link';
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
          {projects.map((project, idx) => (
            <div key={idx} className="workbench-card p-6 rounded-xl">
              <h2 className="text-2xl font-bold mb-2 group-hover:text-[var(--accent-color)] transition">{project.name}</h2>
              <div className="text-sm font-semibold text-[var(--chip-text)] bg-[var(--chip-bg)] px-3 py-1 rounded inline-block mb-2 border border-[var(--chip-border)]">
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
              <div className="text-sm text-[var(--text-muted)]">
                {project.selfReferencing ? (
                  <>
                    <Link
                      href="/"
                      className="text-[var(--accent-color)] hover:underline"
                      title="Déjà vu... a glitch in the Matrix. This project is the site you're already on — clicking loops you back to the home page."
                    >
                      ↻ View Project (Déjà Vu)
                    </Link>
                    <p className="mt-1 text-xs text-[var(--accent-color)] italic">
                      // A glitch in the Matrix: this project is the site you&apos;re already on. Clicking opens the home page.
                    </p>
                  </>
                ) : (
                  project.link && <a href={project.link} className="text-[var(--accent-color)] hover:underline" target="_blank" rel="noopener noreferrer">View Project</a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
