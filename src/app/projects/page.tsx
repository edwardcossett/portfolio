import { data } from '@/lib/data';

export default function Projects() {
  const { projects } = data;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="workbench-frame">
        <header className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Projects</h1>
          <p className="text-gray-400">A gallery of my most significant work and agentic systems.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="workbench-card p-6 rounded-xl">
              <h2 className="text-2xl font-bold mb-2 group-hover:text-tech-blue transition">{project.name}</h2>
              <div className="text-sm font-semibold text-gray-800 bg-gray-100 px-3 py-1 rounded inline-block mb-2 border border-gray-300">
                {project.role}
              </div>
              <p className="text-gray-400 mb-4 text-sm">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-800 border border-gray-200">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="text-sm text-gray-500">
                {project.link && <a href={project.link} className="text-tech-blue hover:underline" target="_blank" rel="noopener noreferrer">View Project</a>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
