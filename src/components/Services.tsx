import {
  Monitor, Smartphone, MessageSquare, Layers,
  Database, ShoppingCart, Briefcase, Rocket
} from 'lucide-react';

const services = [
  {
    icon: Monitor,
    title: 'Лендинги и сайты',
    description: 'Продающие одностраничники, корпоративные сайты, блоги и портфолио с анимациями и адаптивом',
    tags: ['React', 'Tailwind', 'Vite'],
    color: 'brand',
  },
  {
    icon: ShoppingCart,
    title: 'Интернет-магазины',
    description: 'E-commerce решения с каталогом, корзиной, оплатой через Stripe и панелью управления',
    tags: ['Supabase', 'Stripe', 'CRM'],
    color: 'green',
  },
  {
    icon: Smartphone,
    title: 'Мобильные приложения',
    description: 'Кроссплатформенные приложения на React Native + Expo для iOS и Android',
    tags: ['React Native', 'Expo', 'TypeScript'],
    color: 'purple',
  },
  {
    icon: MessageSquare,
    title: 'Telegram-боты',
    description: 'Умные боты для бизнеса: заказы, бронирования, поддержка клиентов, AI-ответы',
    tags: ['Telegraf', 'Node.js', 'AI'],
    color: 'cyan',
  },
  {
    icon: Layers,
    title: 'Мобильные игры',
    description: 'Аркады, головоломки и казуальные игры с SVG-графикой для мобильных устройств',
    tags: ['React Native', 'SVG', 'GameLoop'],
    color: 'amber',
  },
  {
    icon: Database,
    title: 'CRM и дашборды',
    description: 'Панели управления, системы аналитики и внутренние инструменты для бизнеса',
    tags: ['Supabase', 'Auth', 'Realtime'],
    color: 'rose',
  },
  {
    icon: Briefcase,
    title: 'Автоматизации',
    description: 'Интеграции с Telegram, Email, Slack, Discord, SMS, Google Sheets и вебхуками',
    tags: ['API', 'Webhooks', 'Cron'],
    color: 'orange',
  },
  {
    icon: Rocket,
    title: 'Деплой и поддержка',
    description: 'Размещение на Railway, Vercel, VPS. Мониторинг, обновления и техническая поддержка',
    tags: ['Railway', 'CI/CD', 'DevOps'],
    color: 'teal',
  },
];

const colorMap: Record<string, { bg: string; border: string; icon: string; tag: string }> = {
  brand: { bg: 'bg-brand-500/10', border: 'border-brand-500/20', icon: 'text-brand-400', tag: 'bg-brand-500/15 text-brand-300' },
  green: { bg: 'bg-green-500/10', border: 'border-green-500/20', icon: 'text-green-400', tag: 'bg-green-500/15 text-green-300' },
  purple: { bg: 'bg-purple-500/10', border: 'border-purple-500/20', icon: 'text-purple-400', tag: 'bg-purple-500/15 text-purple-300' },
  cyan: { bg: 'bg-cyan-500/10', border: 'border-cyan-500/20', icon: 'text-cyan-400', tag: 'bg-cyan-500/15 text-cyan-300' },
  amber: { bg: 'bg-amber-500/10', border: 'border-amber-500/20', icon: 'text-amber-400', tag: 'bg-amber-500/15 text-amber-300' },
  rose: { bg: 'bg-rose-500/10', border: 'border-rose-500/20', icon: 'text-rose-400', tag: 'bg-rose-500/15 text-rose-300' },
  orange: { bg: 'bg-orange-500/10', border: 'border-orange-500/20', icon: 'text-orange-400', tag: 'bg-orange-500/15 text-orange-300' },
  teal: { bg: 'bg-teal-500/10', border: 'border-teal-500/20', icon: 'text-teal-400', tag: 'bg-teal-500/15 text-teal-300' },
};

export default function Services() {
  return (
    <section id="services" className="relative py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-brand-400 font-semibold text-sm uppercase tracking-wider mb-3">Наши услуги</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Что мы <span className="text-gradient from-brand-400 to-purple-400">создаём</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Полный цикл разработки — от идеи до запуска. Работаем с любыми проектами.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => {
            const Icon = service.icon;
            const colors = colorMap[service.color];
            return (
              <div
                key={index}
                className={`group relative glass rounded-2xl p-6 hover:${colors.border} transition-all duration-500 hover:-translate-y-2 cursor-default`}
              >
                <div className={`w-14 h-14 rounded-2xl ${colors.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-7 h-7 ${colors.icon}`} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{service.description}</p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span key={tag} className={`px-2.5 py-1 text-xs font-medium rounded-lg ${colors.tag}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}