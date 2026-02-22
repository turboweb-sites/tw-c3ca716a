import { Check, Star, Zap, Crown } from 'lucide-react';

const plans = [
  {
    name: 'Лендинг',
    price: 'от 15 000 ₽',
    description: 'Одностраничный продающий сайт',
    icon: Zap,
    features: [
      'Адаптивный дизайн',
      'Анимации и переходы',
      'Форма обратной связи',
      'SEO-оптимизация',
      'Деплой на хостинг',
      'Исходный код',
    ],
    color: 'brand',
    popular: false,
  },
  {
    name: 'Сайт / Приложение',
    price: 'от 40 000 ₽',
    description: 'Полноценный сайт или мобильное приложение',
    icon: Star,
    features: [
      'Всё из тарифа «Лендинг»',
      'Несколько страниц / экранов',
      'База данных Supabase',
      'Авторизация пользователей',
      'Панель управления',
      'Интеграции (Telegram, Email)',
      '30 дней поддержки',
    ],
    color: 'purple',
    popular: true,
  },
  {
    name: 'Под ключ',
    price: 'от 80 000 ₽',
    description: 'Сложный проект с полной автоматизацией',
    icon: Crown,
    features: [
      'Всё из тарифа «Сайт»',
      'E-commerce / CRM',
      'Telegram-бот',
      'Мобильное приложение',
      'Stripe / оплата',
      'AI-интеграции',
      'Аналитика и дашборды',
      '90 дней поддержки',
    ],
    color: 'amber',
    popular: false,
  },
];

const colorMap: Record<string, { border: string; icon: string; bg: string; button: string; badge: string }> = {
  brand: {
    border: 'hover:border-brand-500/30',
    icon: 'text-brand-400',
    bg: 'bg-brand-500/15',
    button: 'bg-white/10 hover:bg-white/20 text-white',
    badge: '',
  },
  purple: {
    border: 'border-purple-500/30 hover:border-purple-500/50',
    icon: 'text-purple-400',
    bg: 'bg-purple-500/15',
    button: 'bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white shadow-lg shadow-brand-500/20',
    badge: 'bg-gradient-to-r from-brand-500 to-purple-500',
  },
  amber: {
    border: 'hover:border-amber-500/30',
    icon: 'text-amber-400',
    bg: 'bg-amber-500/15',
    button: 'bg-white/10 hover:bg-white/20 text-white',
    badge: '',
  },
};

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-brand-400 font-semibold text-sm uppercase tracking-wider mb-3">Тарифы</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Прозрачные <span className="text-gradient from-brand-400 to-amber-400">цены</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Фиксированная стоимость, никаких скрытых платежей. Платите за результат.
          </p>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            const colors = colorMap[plan.color];
            return (
              <div
                key={index}
                className={`relative glass rounded-2xl p-7 ${colors.border} transition-all duration-500 hover:-translate-y-2 ${
                  plan.popular ? 'ring-2 ring-purple-500/30 scale-[1.02]' : ''
                }`}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 ${colors.badge} rounded-full text-xs font-bold text-white`}>
                    Популярный
                  </div>
                )}

                <div className={`w-14 h-14 rounded-2xl ${colors.bg} flex items-center justify-center mb-5`}>
                  <Icon className={`w-7 h-7 ${colors.icon}`} />
                </div>

                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-gray-400 text-sm mb-5">{plan.description}</p>

                <div className="mb-6">
                  <span className="text-3xl font-black text-white">{plan.price}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fi) => (
                    <li key={fi} className="flex items-start gap-3 text-sm text-gray-300">
                      <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={`block w-full py-3.5 rounded-xl text-center font-semibold transition-all duration-300 ${colors.button}`}
                >
                  Выбрать
                </a>
              </div>
            );
          })}
        </div>

        <p className="text-center text-gray-500 text-sm mt-8">

        </p>
      </div>
    </section>
  );
}