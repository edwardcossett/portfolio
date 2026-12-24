import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import {
  data,
  getCompanyDateRange,
  getCompanyStints,
  type ExperienceRole,
} from '@/lib/data';

function RoleSummaryRow({ role }: { role: ExperienceRole }) {
  return (
    <div className="py-4 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-base font-semibold text-[var(--text-main)]">
          {role.title}
        </h3>
        <p className="text-xs font-mono text-[var(--text-muted)] whitespace-nowrap">
          {role.dates}
        </p>
      </div>
      {role.summary && (
        <p className="text-sm text-[var(--text-muted)] mt-1.5 leading-relaxed">
          {role.summary}
        </p>
      )}
    </div>
  );
}

export default function Experience() {
  const { experience } = data;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="workbench-frame">
        <header className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Experience</h1>
          <p className="text-[var(--text-muted)]">
            A timeline of my professional journey through automation, enterprise RPA, and agentic engineering systems.
          </p>
        </header>

        <div className="relative">
          <div
            className="absolute left-4 top-4 bottom-4 w-px bg-[var(--border-color)]"
            aria-hidden="true"
          />
          <div className="space-y-8">
            {experience.map((company) => {
              const stints = getCompanyStints(company);
              const hasMultipleStints = stints.length > 1;

              return (
                <div key={company.slug} className="relative pl-10 sm:pl-12">
                  <span
                    className="absolute left-0 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--accent-color)] bg-[var(--background)] shadow-[0_0_14px_var(--border-color)]"
                    aria-hidden="true"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-color)]" />
                  </span>

                  <article className="workbench-card group p-6 rounded-xl relative">
                    <div className="mb-4">
                      <h2 className="text-2xl font-bold group-hover:text-[var(--accent-color)] transition">
                        <Link
                          href={`/experience/${company.slug}`}
                          className="after:absolute after:inset-0 focus:outline-none"
                        >
                          {company.company}
                        </Link>
                      </h2>
                      <p className="text-xs font-mono text-[var(--text-muted)] mt-1">
                        {getCompanyDateRange(company)}
                        {company.location && ` // ${company.location}`}
                      </p>
                    </div>

                    {hasMultipleStints ? (
                      <div className="space-y-5">
                        {stints.map((stint, stintIndex) => (
                          <div key={stintIndex}>
                            <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--accent-color)]">
                              Stint // {stint.dateRange}
                            </p>
                            <div className="divide-y divide-[var(--border-color)]">
                              {stint.roles.map((role, roleIndex) => (
                                <RoleSummaryRow key={roleIndex} role={role} />
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="divide-y divide-[var(--border-color)]">
                        {(stints[0]?.roles ?? company.roles).map((role, roleIndex) => (
                          <RoleSummaryRow key={roleIndex} role={role} />
                        ))}
                      </div>
                    )}

                    <div className="relative z-10 mt-5 pt-4 border-t border-[var(--border-color)] flex items-center">
                      <Link
                        href={`/experience/${company.slug}`}
                        className="workbench-action workbench-action-primary group/details"
                      >
                        View Details
                        <ArrowRight
                          className="w-3.5 h-3.5 transition-transform group-hover/details:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
