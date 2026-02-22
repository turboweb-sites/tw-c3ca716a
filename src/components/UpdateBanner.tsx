import { Sparkles, CheckCircle, Zap, Rocket, Shield, Globe } from 'lucide-react';

const updates = [
  {
    icon: Zap,
    title: 'Новый AI-движок',
    description: 'Интегрировали ИИ в процесс разработки — генерация кода, контента и дизайна в 5 раз быстрее',
    color: 'from-amber-500 to-orange-500',
    bg: 'bg-amber-500/10',
    iconColor: 'text-amber-400',
  },
  {
    icon: Rocket,
    title: 'Мобильные приложения',
    description: 'Теперь создаём полноценные мобильные приложения на React Native с Expo для iOS и Android',
    color: 'from-brand-500 to-purple-500',
    bg: 'bg-brand-500/10',
    iconColor: 'text-brand-400',
  },
  {
    icon: Shield,
    title: 'Telegram-боты 2.0',
    description: 'Продвинутые боты с inline-клавиатурами, вебхуками, CRM-интеграциями и AI-чатами',
    color: 'from-cyan-500 to-blue-500',
    bg: 'bg-cyan-500/10',
    iconColor: 'text-cyan-400',
  },
  {
    icon: Globe,
    title: 'Деплой в 1 клик',
    description: 'Автоматическое развёртывание на Railway, Vercel или ваш сервер — без головной боли',
    color: 'from-green-500 to-emerald-500',
    bg: 'bg-green-500/10',
    iconColor: 'text-green-400',
  },
];

export default function UpdateBanner() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-950/50 via-transparent to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass-light rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-medium text-amber-300">Что нового</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Обновление <span className="text-gradient from-brand-400 to-cyan-400">Bolt V2</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Мы полностью переосмыслили наш подход. Каждый аспект стал лучше.
          </p>
        </div>

        {/* Update cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {updates.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="group relative glass rounded-2xl p-6 sm:p-8 hover:border-brand-500/30 transition-all duration-500 hover:-translate-y-1"
              >
                {/* Gradient bg on hover */}
                <div className={`absolute inset-0 rounded-2xl ${item.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10 flex gap-5">
                  <div className={`flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-bold text-white">{item.title}</h3>
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    </div>
                    <p className="text-gray-400 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}