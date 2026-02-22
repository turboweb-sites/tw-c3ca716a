const technologies = [
  { name: 'React', category: 'Frontend', color: '#61DAFB' },
  { name: 'TypeScript', category: 'Language', color: '#3178C6' },
  { name: 'Tailwind CSS', category: 'Styling', color: '#06B6D4' },
  { name: 'Vite', category: 'Build', color: '#646CFF' },
  { name: 'Node.js', category: 'Backend', color: '#339933' },
  { name: 'Supabase', category: 'Database', color: '#3ECF8E' },
  { name: 'React Native', category: 'Mobile', color: '#61DAFB' },
  { name: 'Expo', category: 'Mobile', color: '#000020' },
  { name: 'Telegraf', category: 'Bots', color: '#0088CC' },
  { name: 'Stripe', category: 'Payments', color: '#635BFF' },
  { name: 'Railway', category: 'Deploy', color: '#0B0D0E' },
  { name: 'Express', category: 'API', color: '#000000' },
];

export default function TechStack() {
  return (
    <section id="tech" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-950/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-brand-400 font-semibold text-sm uppercase tracking-wider mb-3">Технологии</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Наш <span className="text-gradient from-cyan-400 to-brand-400">стек</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Только проверенные, современные технологии для надёжных продуктов
          </p>
        </div>

        {/* Tech grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="group glass rounded-2xl p-5 text-center hover:border-brand-500/30 transition-all duration-300 hover:-translate-y-1 cursor-default"
            >
              <div
                className="w-12 h-12 rounded-xl mx-auto mb-3 flex items-center justify-center text-2xl font-black transition-transform duration-300 group-hover:scale-110"
                style={{ backgroundColor: `${tech.color}20`, color: tech.color }}
              >
                {tech.name[0]}
              </div>
              <h3 className="text-white font-semibold text-sm mb-1">{tech.name}</h3>
              <span className="text-gray-500 text-xs">{tech.category}</span>
            </div>
          ))}
        </div>

        {/* Infinite scroll effect for logos */}
        <div className="mt-16 relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-dark-900 to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-dark-900 to-transparent z-10" />
          <div className="flex gap-8 overflow-hidden">
            <div className="flex gap-8 animate-[scroll_30s_linear_infinite]">
              {[...technologies, ...technologies].map((tech, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 px-6 py-3 glass-light rounded-xl flex items-center gap-3"
                >
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: tech.color }}
                  />
                  <span className="text-gray-300 text-sm font-medium whitespace-nowrap">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}