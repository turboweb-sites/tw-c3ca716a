import { ExternalLink, ArrowRight } from 'lucide-react';

const projects = [
  {
    title: 'E-commerce платформа',
    category: 'Интернет-магазин',
    description: 'Полноценный магазин с каталогом, корзиной, оплатой Stripe и CRM-панелью',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop',
    tags: ['React', 'Supabase', 'Stripe'],
    color: 'from-brand-500 to-purple-500',
  },
  {
    title: 'Telegram-бот для ресторана',
    category: 'Telegram-бот',
    description: 'Бот для заказа еды с меню, корзиной, оплатой и уведомлениями для персонала',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=500&fit=crop',
    tags: ['Telegraf', 'Node.js', 'Supabase'],
    color: 'from-cyan-500 to-blue-500',
  },
  {
    title: 'Мобильное приложение фитнес',
    category: 'Мобильное приложение',
    description: 'Трекер тренировок с программами, таймерами и статистикой прогресса',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=500&fit=crop',
    tags: ['React Native', 'Expo', 'TypeScript'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Корпоративная CRM',
    category: 'Дашборд',
    description: 'Панель управления клиентами, задачами и аналитикой для команды продаж',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=500&fit=crop',
    tags: ['React', 'Supabase', 'Realtime'],
    color: 'from-amber-500 to-orange-500',
  },
  {
    title: 'Лендинг автодетейлинга',
    category: 'Лендинг',
    description: 'Премиум-лендинг для студии детейлинга с формой записи и галереей работ',
    image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800&h=500&fit=crop',
    tags: ['React', 'Tailwind', 'Анимации'],
    color: 'from-rose-500 to-pink-500',
  },
  {
    title: 'Сайт недвижимости',
    category: 'Сайт',
    description: 'Каталог объектов с фильтрами, картой и формой заявки для агентства',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=500&fit=crop',
    tags: ['React', 'Google Maps', 'Supabase'],
    color: 'from-violet-500 to-indigo-500',
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-brand-400 font-semibold text-sm uppercase tracking-wider mb-3">Портфолио</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Наши <span className="text-gradient from-brand-400 to-amber-400">проекты</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Каждый проект — уникальное решение бизнес-задачи клиента
          </p>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group glass rounded-2xl overflow-hidden hover:border-brand-500/30 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${project.color} opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 glass rounded-xl flex items-center justify-center">
                    <ExternalLink className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="absolute bottom-3 left-3">
                  <span className="px-3 py-1 glass text-xs font-medium text-white rounded-lg">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-brand-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 text-xs font-medium rounded-lg bg-white/5 text-gray-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View more */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-brand-400 font-semibold hover:text-brand-300 transition-colors group"
          >
            Хотите так же? Обсудим ваш проект
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}