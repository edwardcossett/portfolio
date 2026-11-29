import { data } from '@/lib/data';

export default function Skills() {
  const { skills } = data;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="workbench-frame">
        <header className="mb-12">
          <h1 className="text-4xl font-bold mb-4">Skills & Competencies</h1>
          <p className="text-gray-400">My tech stack, certifications, and core competencies.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, items], idx) => (
            <div key={idx} className="workbench-card p-6 rounded-xl">
              <h2 className="text-xl font-bold mb-4 text-tech-blue">{category.replace('_', ' ')}</h2>
              <ul className="space-y-2">
                {items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-tech-blue" />
                    <span className="text-gray-400">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
