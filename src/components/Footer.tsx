import { Zap, Heart, MessageCircle, Circle, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-xl font-bold">
                  <span className="text-white">Code</span>
                  <span className="text-brand-400">Zavod</span>
                </span>
                <span className="text-[10px] font-semibold text-brand-400 tracking-wider uppercase">Bolt V2</span>
              </div>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md mb-6">
              Создаём профессиональные сайты, приложения, Telegram-ботов и мобильные игры.
              Современные технологии, чистый код, быстрый результат.
            </p>
            <div className="flex gap-3">
              <a
                href="https://t.me/codezavod"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 glass-light rounded-xl flex items-center justify-center text-gray-400 hover:text-brand-400 hover:bg-brand-500/10 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/codezavod"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 glass-light rounded-xl flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all"
              >
                <Circle className="w-5 h-5" />
              </a>
              <a
                href="mailto:hello@codezavod.ru"
                className="w-10 h-10 glass-light rounded-xl flex items-center justify-center text-gray-400 hover:text-brand-400 hover:bg-brand-500/10 transition-all"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Услуги</h4>
            <ul className="space-y-2.5">
              {['Лендинги', 'Интернет-магазины', 'Мобильные приложения', 'Telegram-боты', 'CRM и дашборды'].map((item) => (
                <li key={item}>
                  <a href="#services" className="text-gray-400 text-sm hover:text-brand-300 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Компания</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Портфолио', href: '#portfolio' },
                { label: 'Как мы работаем', href: '#how' },
                { label: 'Цены', href: '#pricing' },
                { label: 'Отзывы', href: '#reviews' },
                { label: 'Контакты', href: '#contact' },
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="text-gray-400 text-sm hover:text-brand-300 transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} CodeZavod - Bolt V2. Все права защищены.
          </p>
          <p className="text-gray-500 text-sm flex items-center gap-1.5">
            Сделано с <Heart className="w-4 h-4 text-red-500 fill-red-500" /> на CodeZavod - Bolt V2
          </p>
        </div>
      </div>
    </footer>
  );
}