import { data } from '@/lib/data';

export default function Experience() {
  const { experience } = data;

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="workbench-frame">
        <h1 className="text-4xl font-bold mb-8">Experience</h1>
        <div className="space-y-12">
          {experience.map((item, idx) => (
            <div key={idx} className="workbench-card border-l-4 border-tech-blue p-6 rounded-xl">
              <h2 className="text-2xl font-bold">{item.company}</h2>
              <div className="mt-4 space-y-4">
                {item.roles.map((role, roleIdx) => (
                  <div key={roleIdx}>
                    <h3 className="text-xl font-semibold">{role.title}</h3>
                    <p className="text-gray-400 italic">{role.dates}</p>
                    <ul className="list-disc list-inside mt-2 text-gray-400 space-y-1">
                      {role.achievements.map((ach, achIdx) => (
                        <li key={achIdx}>{ach}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
