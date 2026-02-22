import { useState } from 'react';
import { Send, MessageCircle, Phone, Mail, CheckCircle, Zap } from 'lucide-react';

export default function CTA() {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', contact: '', message: '' });
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-950/80 via-dark-900 to-purple-950/50" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-brand-600/15 rounded-full blur-[128px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left side */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 glass-light rounded-full mb-6">
              <Zap className="w-4 h-4 text-brand-400" />
              <span className="text-sm font-medium text-brand-300">Бесплатная консультация</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              Готовы запустить
              <br />
              <span className="text-gradient from-brand-400 to-cyan-400">свой проект?</span>
            </h2>

            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Опишите вашу идею — мы оценим сроки и стоимость бесплатно.
              Первый ответ в течение 2 часов.
            </p>

            <div className="space-y-4">
              <a
                href="https://t.me/codezavod"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 glass-light rounded-xl hover:bg-brand-500/10 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold group-hover:text-brand-300 transition-colors">Telegram</h4>
                  <p className="text-gray-400 text-sm">@codezavod — отвечаем быстрее всего</p>
                </div>
              </a>

              <a
                href="tel:+79001234567"
                className="flex items-center gap-4 p-4 glass-light rounded-xl hover:bg-brand-500/10 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                  <Phone className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold group-hover:text-brand-300 transition-colors">Телефон</h4>
                  <p className="text-gray-400 text-sm">+7 (900) 123-45-67</p>
                </div>
              </a>

              <a
                href="mailto:hello@codezavod.ru"
                className="flex items-center gap-4 p-4 glass-light rounded-xl hover:bg-brand-500/10 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold group-hover:text-brand-300 transition-colors">Email</h4>
                  <p className="text-gray-400 text-sm">hello@codezavod.ru</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right side — Form */}
          <div className="glass rounded-3xl p-6 sm:p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-green-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Заявка отправлена!</h3>
                <p className="text-gray-400">Мы ответим в течение 2 часов</p>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-bold text-white mb-2">Оставить заявку</h3>
                <p className="text-gray-400 text-sm mb-6">Расскажите о вашем проекте</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Ваше имя</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Александр"
                      required
                      className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/20 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Telegram или телефон</label>
                    <input
                      type="text"
                      value={formData.contact}
                      onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                      placeholder="@username или +7..."
                      required
                      className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/20 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">Что нужно сделать?</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Опишите ваш проект: сайт, бот, приложение..."
                      rows={4}
                      required
                      className="w-full px-4 py-3.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-brand-500/50 focus:ring-2 focus:ring-brand-500/20 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-brand-600 to-brand-500 text-white font-bold text-lg rounded-xl hover:shadow-lg hover:shadow-brand-500/30 transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
                  >
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    Отправить заявку
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}