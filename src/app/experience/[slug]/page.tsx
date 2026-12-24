import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import {
  data,
  getCompanyDateRange,
  getCompanyStints,
  getProjectsForCompany,
} from '@/lib/data';

export const dynamicParams = false;

export function generateStaticParams() {
  return data.experience.map((company) => ({ slug: company.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const company = data.experience.find((item) => item.slug === slug);

  if (!company) {
    return { title: 'Experience Not Found | Edward Cossett' };
  }

  return {
    title: `${company.company} | Edward Cossett`,
    description:
      company.roles[0]?.summary ?? `Professional experience at ${company.company}.`,
  };
}

export default async function CompanyExperiencePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const company = data.experience.find((item) => item.slug === slug);

  if (!company) notFound();

  const relatedProjects = getProjectsForCompany(company.company);
  const stints = getCompanyStints(company);
  const hasMultipleStints = stints.length > 1;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="workbench-frame">
        <Link
          href="/experience"
          className="group inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-md border border-[var(--accent-color)] bg-[var(--chip-bg)] font-mono text-xs font-semibold uppercase tracking-widest text-[var(--accent-color)] shadow-[0_0_18px_var(--border-color)] hover:bg-[var(--accent-color)] hover:text-white transition-all"
        >
          <ArrowLeft
            className="w-4 h-4 transition-transform group-hover:-translate-x-1"
            aria-hidden="true"
          />
          Back to Experience
        </Link>

        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-4">{company.company}</h1>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-[var(--chip-text)] bg-[var(--chip-bg)] px-3 py-1 rounded border border-[var(--chip-border)]">
              {company.roles.length} {company.roles.length === 1 ? 'Role' : 'Roles'}
            </span>
            <span className="text-xs font-mono text-[var(--text-muted)]">
              {getCompanyDateRange(company)}
            </span>
            {company.location && (
              <span className="text-xs font-mono text-[var(--text-muted)]">
                // {company.location}
              </span>
            )}
          </div>
        </header>

        <div className="space-y-8">
          <section>
            <h2 className="text-xl font-bold mb-4 terminal-heading">Roles</h2>
            <div className="space-y-6">
              {stints.map((stint, stintIndex) => (
                <div key={stintIndex}>
                  {hasMultipleStints && (
                    <div className="mb-4 flex items-center gap-3 pl-10 sm:pl-12">
                      <span
                        className="h-2 w-2 rotate-45 bg-[var(--accent-color)]"
                        aria-hidden="true"
                      />
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-color)]">
                        Stint // {stint.dateRange}
                      </p>
                    </div>
                  )}

                  <div className="relative">
                    <div
                      className="absolute left-4 top-8 bottom-8 w-px bg-[var(--border-color)]"
                      aria-hidden="true"
                    />
                    <div className="space-y-6">
                      {stint.roles.map((role, roleIndex) => (
                        <div key={roleIndex} className="relative pl-10 sm:pl-12">
                          <span
                            className="absolute left-0 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--accent-color)] bg-[var(--background)] shadow-[0_0_14px_var(--border-color)]"
                            aria-hidden="true"
                          >
                            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-color)]" />
                          </span>

                          <article className="workbench-card p-6 md:p-7">
                            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-3">
                              <h3 className="text-xl font-bold">{role.title}</h3>
                              <p className="text-xs font-mono text-[var(--text-muted)] whitespace-nowrap">
                                {role.dates}
                              </p>
                            </div>

                            {role.summary && (
                              <p className="text-base md:text-lg leading-relaxed text-[var(--text-main)] border-l-2 border-[var(--accent-color)] pl-3 mb-4">
                                {role.summary}
                              </p>
                            )}

                            <ul className="list-disc list-inside space-y-2 text-sm md:text-base text-[var(--text-muted)] marker:text-[var(--accent-color)]">
                              {role.achievements.map((achievement, achievementIndex) => (
                                <li key={achievementIndex}>{achievement}</li>
                              ))}
                            </ul>
                          </article>
                        </div>
                      ))}
                    </div>
                  </div>

                  {hasMultipleStints && stintIndex < stints.length - 1 && (
                    <div
                      className="mt-6 flex items-center gap-3 pl-10 sm:pl-12"
                      aria-hidden="true"
                    >
                      <span className="h-px flex-1 border-t border-dashed border-[var(--border-color)]" />
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--text-muted)]">
                        // Gap between stints
                      </span>
                      <span className="h-px flex-1 border-t border-dashed border-[var(--border-color)]" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {relatedProjects.length > 0 && (
            <section className="workbench-card p-6 md:p-8">
              <h2 className="text-xl font-bold mb-4 terminal-heading">Related Projects</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {relatedProjects.map((project) => (
                  <Link
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    className="group rounded-lg border border-[var(--border-color)] bg-[var(--chip-bg)] p-4 transition hover:border-[var(--accent-color)] hover:shadow-[0_0_18px_var(--border-color)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-bold text-[var(--text-main)] group-hover:text-[var(--accent-color)] transition">
                        {project.name}
                      </h3>
                      <ArrowRight
                        className="w-4 h-4 shrink-0 mt-1 text-[var(--accent-color)] transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-sm text-[var(--text-muted)] mt-2 leading-relaxed">
                      {project.description}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
