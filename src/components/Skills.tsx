'use client';

const defaultSkills = [
  { name: 'JavaScript', level: 90, color: 'from-yellow-400 to-yellow-600' },
  { name: 'TypeScript', level: 85, color: 'from-blue-400 to-blue-600' },
  { name: 'React', level: 88, color: 'from-cyan-400 to-cyan-600' },
  { name: 'Node.js', level: 82, color: 'from-green-400 to-green-600' },
  { name: 'Python', level: 80, color: 'from-yellow-500 to-blue-500' },
  { name: 'SQL', level: 75, color: 'from-purple-400 to-purple-600' },
  { name: 'Git', level: 85, color: 'from-orange-400 to-orange-600' },
  { name: 'HTML/CSS', level: 95, color: 'from-pink-400 to-pink-600' },
];

interface Props {
  skills?: Array<{ name: string; level: number; color: string }>;
}

export default function Skills({ skills = defaultSkills }: Props) {
  return (
    <section id="habilidades" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">Habilidades</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Tecnologías y herramientas que domino
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((skill, index) => (
            <div key={skill.name} className="group">
              <div className="flex justify-between mb-2">
                <span className="text-white font-medium">{skill.name}</span>
                <span className="text-gray-400">{skill.level}%</span>
              </div>
              <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: '⚛️', label: 'Frontend', techs: 'React, Next.js, Vue' },
            { icon: '🔧', label: 'Backend', techs: 'Node.js, Python, Go' },
            { icon: '🗄️', label: 'Base de Datos', techs: 'PostgreSQL, MongoDB' },
            { icon: '☁️', label: 'Cloud', techs: 'AWS, Azure, GCP' },
          ].map((item) => (
            <div
              key={item.label}
              className="p-6 bg-white/5 rounded-xl border border-white/10 text-center card-hover"
            >
              <div className="text-4xl mb-3">{item.icon}</div>
              <div className="text-white font-semibold">{item.label}</div>
              <div className="text-sm text-gray-400 mt-1">{item.techs}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
