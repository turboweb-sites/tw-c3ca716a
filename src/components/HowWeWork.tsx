import { MessageSquare, Paintbrush, Code, Rocket, CheckCircle } from 'lucide-react';

const steps = [
  {
    step: '01',
    icon: MessageSquare,
    title: 'Обсуждение',
    description: 'Узнаём вашу задачу, бизнес-цели и пожелания. Формируем техническое задание.',
    details: ['Бриф и аналитика', 'Оценка сроков', 'Выбор технологий'],
    color: 'brand',
  },
  {
    step: '02',
    icon: Paintbrush,
    title: 'Дизайн',
    description: 'Создаём макет с учётом вашего бренда. Современный UI/UX, адаптив под все устройства.',
    details: ['Прототип', 'UI/UX дизайн', 'Адаптивность'],
    color: 'purple',
  },
  {
    step: '03',
    icon: Code,
    title: 'Разработка',
    description: 'Пишем чистый, типизированный код. React, TypeScript, лучшие практики индустрии.',
    details: ['Чистый код', 'TypeScript', 'Тестирование'],
    color: 'cyan',
  },
  {
    step: '04',
    icon: Rocket,
    title: 'Запуск',
    description: 'Деплоим проект, настраиваем домен, SSL, мониторинг. Обучаем работе с панелью.',
    details: ['Деплой', 'Настройка домена', 'Поддержка'],
    color: 'green',
  },
];

const colorClasses: Record<string, { bg: string; icon: string; step: string; dot: string }> = {
  brand: { bg: 'bg-brand-500/15', icon: 'text-brand-400', step: 'text-brand-500', dot: 'bg-brand-500' },
  purple: { bg: 'bg-purple-500/15', icon: 'text-purple-400', step: 'text-purple-500', dot: 'bg-purple-500' },
  cyan: { bg: 'bg-cyan-500/15', icon: 'text-cyan-400', step: 'text-cyan-500', dot: 'bg-cyan-500' },
  green: { bg: 'bg-green-500/15', icon: 'text-green-400', step: 'text-green-500', dot: 'bg-green-500' },
};

export default function HowWeWork() {
  return (
    <section id="how" className="relative py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-950/20 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-brand-400 font-semibold text-sm uppercase tracking-wider mb-3">Процесс</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Как мы <span className="text-gradient from-green-400 to-brand-400">работаем</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Прозрачный процесс от первого сообщения до запуска продукта
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, index) => {
            const Icon = item.icon;
            const colors = colorClasses[item.color];
            return (
              <div key={index} className="relative group">
                {/* Connector line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[calc(100%+0.5rem)] w-[calc(100%-1rem)] h-px bg-gradient-to-r from-gray-700 to-gray-800 z-0" />
                )}

                <div className="glass rounded-2xl p-6 hover:border-brand-500/20 transition-all duration-500 hover:-translate-y-2 h-full">
                  {/* Step number */}
                  <span className={`text-5xl font-black ${colors.step} opacity-20 absolute top-4 right-4`}>
                    {item.step}
                  </span>

                  <div className={`w-14 h-14 rounded-2xl ${colors.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-7 h-7 ${colors.icon}`} />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">{item.description}</p>

                  <ul className="space-y-2">
                    {item.details.map((detail, di) => (
                      <li key={di} className="flex items-center gap-2 text-sm text-gray-300">
                        <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}