import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import { data, getCompanyForProject } from '@/lib/data';
import { ProjectLink } from '@/components/ProjectLink';

export const dynamicParams = false;

export function generateStaticParams() {
  return data.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = data.projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: 'Project Not Found | Edward Cossett' };
  }

  return {
    title: `${project.name} | Edward Cossett`,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = data.projects.find((item) => item.slug === slug);

  if (!project) notFound();

  const relatedCompany = getCompanyForProject(project);
  const isEducationProject = data.education.relatedProjectSlug === project.slug;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="workbench-frame">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-md border border-[var(--accent-color)] bg-[var(--chip-bg)] font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-color)] shadow-[0_0_18px_var(--border-color)] hover:bg-[var(--accent-color)] hover:text-white transition-all"
        >
          <ArrowLeft
            className="w-4 h-4 transition-transform group-hover:-translate-x-1"
            aria-hidden="true"
          />
          Back to Projects
        </Link>

        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-4">{project.name}</h1>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-[var(--chip-text)] bg-[var(--chip-bg)] px-3 py-1 rounded border border-[var(--chip-border)]">
              {project.role}
            </span>
            {project.dates && (
              <span className="text-xs font-mono text-[var(--text-muted)]">{project.dates}</span>
            )}
            {project.location && (
              <span className="text-xs font-mono text-[var(--text-muted)]">// {project.location}</span>
            )}
          </div>
        </header>

        <div className="space-y-6">
          <section className="workbench-card p-6 md:p-8">
            <h2 className="text-xl font-bold mb-4 terminal-heading">Overview</h2>
            <p className="text-base md:text-lg leading-relaxed text-[var(--text-muted)]">
              {project.description}
            </p>
          </section>

          {project.highlights && project.highlights.length > 0 && (
            <section className="workbench-card p-6 md:p-8">
              <h2 className="text-xl font-bold mb-4 terminal-heading">Highlights</h2>
              <ul className="list-disc list-inside space-y-2 text-[var(--text-muted)] marker:text-[var(--accent-color)]">
                {project.highlights.map((highlight, index) => (
                  <li key={index}>{highlight}</li>
                ))}
              </ul>
            </section>
          )}

          <section className="workbench-card p-6 md:p-8">
            <h2 className="text-xl font-bold mb-4 terminal-heading">Technologies</h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-[var(--chip-bg)] rounded text-xs text-[var(--chip-text)] border border-[var(--chip-border)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {relatedCompany && (
            <section className="workbench-card p-6 md:p-8">
              <h2 className="text-xl font-bold mb-4 terminal-heading">Related Experience</h2>
              <p className="text-[var(--text-muted)] mb-4">
                This project was completed as part of my role at {relatedCompany.company}.
              </p>
              <Link
                href={`/experience/${relatedCompany.slug}`}
                className="workbench-action group/experience"
              >
                View Experience at {relatedCompany.company}
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform group-hover/experience:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </section>
          )}

          {isEducationProject && (
            <section className="workbench-card p-6 md:p-8">
              <h2 className="text-xl font-bold mb-4 terminal-heading">Related Education</h2>
              <p className="text-[var(--text-muted)] mb-4">
                This project was completed as my capstone at {data.education.institution}.
              </p>
              <Link
                href="/education"
                className="workbench-action group/education"
              >
                View Education
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform group-hover/education:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </section>
          )}

          {(project.link || project.selfReferencing) && (
            <div className="pt-2">
              <ProjectLink project={project} variant="primary" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
