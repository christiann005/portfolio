'use client';

const defaultExperience = [
  {
    id: 1,
    role: 'Desarrollador Full Stack',
    company: 'Empresa Tech',
    period: '2023 - Presente',
    description: 'Desarrollo de aplicaciones web usando React, Node.js y PostgreSQL. Liderazgo técnico de equipo de 5 desarrolladores.',
    icon: '💻',
  },
  {
    id: 2,
    role: 'Desarrollador Frontend',
    company: 'Startup Digital',
    period: '2021 - 2023',
    description: 'Creación de interfaces modernas con React y TypeScript. Implementación de diseños responsive y accesibles.',
    icon: '🎨',
  },
  {
    id: 3,
    role: 'Desarrollador Junior',
    company: 'Agencia Web',
    period: '2020 - 2021',
    description: 'Desarrollo de sitios web y landing pages. Trabajo con HTML, CSS, JavaScript y WordPress.',
    icon: '🚀',
  },
];

interface Props {
  experience?: typeof defaultExperience;
}

export default function Experience({ experience = defaultExperience }: Props) {
  return (
    <section id="experiencia" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">Experiencia</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Mi trayectoria profesional
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-purple-500 to-blue-500" />

          <div className="space-y-12">
            {experience.map((exp, index) => (
              <div
                key={exp.id}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full border-4 border-slate-900 z-10" />

                {/* Content */}
                <div className={`ml-8 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <div className="bg-slate-800 rounded-xl p-6 border border-white/10 card-hover">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-3xl">{exp.icon}</span>
                      <div>
                        <h3 className="text-xl font-semibold text-white">{exp.role}</h3>
                        <p className="text-purple-400">{exp.company}</p>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500 mb-3">{exp.period}</div>
                    <p className="text-gray-400">{exp.description}</p>
                  </div>
                </div>

                {/* Empty space for opposite side */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
