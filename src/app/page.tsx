import Link from 'next/link';
import { data } from '@/lib/data';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default function Home() {
  const { personal_info, summary } = data;

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="workbench-frame mb-10">
        <header className="mb-12 flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <div className="text-xs font-mono text-[var(--accent-color)] tracking-widest uppercase">
                // SYS_INIT: EDWARD_COSSETT_ENGINEER_DECK
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-color)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-color)] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent-color)]"></span>
                </span>
                SYS_ACTIVE
              </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 tracking-tight text-[var(--text-main)] font-mono">
              {personal_info.name.split(' ').map((word, i) => (
                <span key={i} className={word === 'Cossett' ? 'text-[var(--accent-color)]' : ''}>
                  {word}{' '}
                </span>
              ))}
            </h1>
            <p className="text-base md:text-lg text-[var(--text-muted)] mb-6 font-mono leading-relaxed">
              {personal_info.title}
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <a 
                href={personal_info.linkedin} 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-workbench btn-tech-accent"
              >
                [ LinkedIn Profile ]
              </a>
              <Link 
                href="/projects" 
                className="btn-workbench btn-ghost"
              >
                [ View Projects ]
              </Link>
            </div>
          </div>
          <div className="relative group shrink-0">
            <div className="absolute -inset-1 bg-gradient-to-r from-[var(--accent-color)] to-[var(--border-color)] rounded-lg blur opacity-40 group-hover:opacity-75 transition duration-300"></div>
            <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-lg overflow-hidden border-2 border-[var(--accent-color)] bg-slate-900 shadow-2xl">
              <img 
                src={`${basePath}/profile-pic.png`} 
                alt={personal_info.name} 
                className="w-full h-full object-cover filter contrast-110"
              />
            </div>
          </div>
        </header>

        <section className="p-6 md:p-8 workbench-card">
          <h2 className="text-xl font-bold mb-4 terminal-heading">Professional Summary</h2>
          <p className="text-base md:text-lg leading-relaxed text-[var(--text-muted)]">
            {summary}
          </p>
        </section>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Link href="/experience" className="p-6 workbench-card group block">
          <h3 className="text-lg font-bold mb-3 terminal-heading">Experience</h3>
          <p className="text-base leading-relaxed text-[var(--text-muted)]">
            My professional journey through automation, enterprise RPA, and agentic engineering systems.
          </p>
        </Link>
        <Link href="/projects" className="p-6 workbench-card group block">
          <h3 className="text-lg font-bold mb-3 terminal-heading">Projects</h3>
          <p className="text-base leading-relaxed text-[var(--text-muted)]">
            A gallery of production-grade work, custom AI workflows, and browser automation tools.
          </p>
        </Link>
        <Link href="/skills" className="p-6 workbench-card group block">
          <h3 className="text-lg font-bold mb-3 terminal-heading">Skills</h3>
          <p className="text-base leading-relaxed text-[var(--text-muted)]">
            Comprehensive breakdown of my tech stack and core competencies.
          </p>
        </Link>
        <Link href="/education" className="p-6 workbench-card group block">
          <h3 className="text-lg font-bold mb-3 terminal-heading">Education</h3>
          <p className="text-base leading-relaxed text-[var(--text-muted)]">
            Academic background, certifications, and technical credentials.
          </p>
        </Link>
      </div>
    </div>
  );
}
