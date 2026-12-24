import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { data } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Education | Edward Cossett',
  description: 'Academic background, certifications, and credentials.',
};

export default function Education() {
  const { education, certifications, projects } = data;
  const relatedProject = education.relatedProjectSlug
    ? projects.find((project) => project.slug === education.relatedProjectSlug)
    : undefined;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="workbench-frame">
        <header className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Education</h1>
          <p className="text-[var(--text-muted)]">
            Academic background, certifications, and credentials.
          </p>
        </header>

        <div className="space-y-6">
          <section className="workbench-card p-6 md:p-8">
            <h2 className="text-xl font-bold mb-4 terminal-heading">Academic Background</h2>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
              <h3 className="text-2xl font-bold text-[var(--text-main)]">
                {education.institution}
              </h3>
              <p className="text-xs font-mono text-[var(--text-muted)] whitespace-nowrap">
                {education.dates}
              </p>
            </div>
            <p className="text-base md:text-lg font-semibold text-[var(--accent-color)] mt-2">
              {education.degree}
            </p>

            {education.programSummary && (
              <p className="text-base leading-relaxed text-[var(--text-muted)] mt-4">
                {education.programSummary}
              </p>
            )}

            {education.programUrl && (
              <div className="mt-4">
                <a
                  href={education.programUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="workbench-action"
                >
                  View Cyber Engineering Program
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            )}

            {education.coursework.length > 0 && (
              <div className="mt-6">
                <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)] mb-3">
                  Relevant Coursework
                </h4>
                <div className="flex flex-wrap gap-2">
                  {education.coursework.map((course, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-[var(--chip-bg)] rounded text-xs text-[var(--chip-text)] border border-[var(--chip-border)]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </section>

          {certifications.length > 0 && (
            <section className="workbench-card p-6 md:p-8">
              <h2 className="text-xl font-bold mb-4 terminal-heading">Certifications</h2>
              <div className="space-y-4">
                {certifications.map((certification, index) => (
                  <div
                    key={index}
                    className="flex flex-col gap-3 rounded-lg border border-[var(--border-color)] bg-[var(--chip-bg)] p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <h3 className="font-semibold text-[var(--text-main)]">
                        {certification.name}
                      </h3>
                      <p className="mt-1 text-xs font-mono text-[var(--text-muted)]">
                        {certification.issuer}
                        {certification.date && ` // ${certification.date}`}
                      </p>
                    </div>
                    {certification.credentialUrl && (
                      <a
                        href={certification.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="workbench-action self-start sm:self-center"
                      >
                        Verify Credential
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {relatedProject && (
            <section className="workbench-card p-6 md:p-8">
              <h2 className="text-xl font-bold mb-4 terminal-heading">Related Project</h2>
              <Link
                href={`/projects/${relatedProject.slug}`}
                className="group flex flex-col rounded-lg border border-[var(--border-color)] bg-[var(--chip-bg)] p-4 transition hover:border-[var(--accent-color)] hover:shadow-[0_0_18px_var(--border-color)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold text-[var(--text-main)] group-hover:text-[var(--accent-color)] transition">
                    {relatedProject.name}
                  </h3>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 mt-1 text-[var(--accent-color)] transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-sm text-[var(--text-muted)] mt-2 leading-relaxed">
                  {relatedProject.description}
                </p>
              </Link>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
