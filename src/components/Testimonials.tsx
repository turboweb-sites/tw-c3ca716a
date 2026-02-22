import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Алексей Петров',
    role: 'Владелец автосервиса',
    text: 'Сделали лендинг для нашей детейлинг-студии за 3 дня. Дизайн огонь, клиенты стали записываться онлайн. Рекомендую!',
    rating: 5,
    avatar: '🚗',
  },
  {
    name: 'Мария Козлова',
    role: 'Ресторатор',
    text: 'Telegram-бот для ресторана — это лучшее решение. Заказы приходят автоматически, персонал доволен, выручка выросла на 30%.',
    rating: 5,
    avatar: '🍽️',
  },
  {
    name: 'Дмитрий Волков',
    role: 'CEO стартапа',
    text: 'Заказали MVP мобильного приложения. Получили готовый продукт с авторизацией, базой и деплоем. Всё работает как часы.',
    rating: 5,
    avatar: '🚀',
  },
  {
    name: 'Екатерина Смирнова',
    role: 'Фитнес-тренер',
    text: 'Мне сделали сайт с расписанием и формой записи. Теперь клиенты записываются сами, а я экономлю 3 часа в день.',
    rating: 5,
    avatar: '💪',
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="relative py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-brand-400 font-semibold text-sm uppercase tracking-wider mb-3">Отзывы</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Что говорят <span className="text-gradient from-amber-400 to-brand-400">клиенты</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Реальные отзывы от предпринимателей, которые доверили нам свои проекты
          </p>
        </div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="group glass rounded-2xl p-6 sm:p-8 hover:border-brand-500/20 transition-all duration-500 hover:-translate-y-1"
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-brand-500/30 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-300 leading-relaxed mb-6 text-base">
                «{review.text}»
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-500/20 flex items-center justify-center text-2xl">
                  {review.avatar}
                </div>
                <div>
                  <h4 className="text-white font-semibold">{review.name}</h4>
                  <p className="text-gray-500 text-sm">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}