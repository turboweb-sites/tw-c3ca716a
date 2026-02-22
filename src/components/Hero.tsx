import { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Rocket, Code, Zap, DollarSign, Crown, Gem, Trophy } from 'lucide-react';

export default function Hero() {
  const [sparkles, setSparkles] = useState<Array<{ id: number; x: number; y: number; delay: number; size: number }>>([]);

  useEffect(() => {
    const generated = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 3,
      size: Math.random() * 8 + 4,
    }));
    setSparkles(generated);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-600/20 rounded-full blur-[128px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-600/15 rounded-full blur-[128px] animate-pulse-glow" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: '3s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="animate-slide-up inline-flex items-center gap-2 px-5 py-2.5 glass-light rounded-full mb-8">
          <Sparkles className="w-4 h-4 text-brand-400" />
          <span className="text-sm font-medium text-brand-300">Bolt V2 — Полное обновление</span>
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
        </div>

        {/* Main heading */}
        <h1 className="animate-slide-up text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95] tracking-tight mb-6">
          <span className="text-white">Мы — </span>
          <span className="text-gradient from-brand-400 via-purple-400 to-cyan-400 bg-[length:200%_auto] animate-gradient-x">
            CodeZavod
          </span>
          <br />
          <span className="text-white">Мы обновились</span>
        </h1>

        {/* Subtitle */}
        <p className="animate-slide-up-delay max-w-2xl mx-auto text-lg sm:text-xl text-gray-400 mb-10 leading-relaxed">
          Создаём сайты, приложения, Telegram-ботов и мобильные игры нового поколения.
          <span className="text-brand-300 font-medium"> Быстрее. Мощнее. Красивее.</span>
        </p>

        {/* CTAs */}
        <div className="animate-slide-up-delay-2 flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          {/* 💰 MONEY BUTTON — the star of the show */}
          <a
            href="#contact"
            className="group relative px-10 py-5 rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-2 animate-money-pulse"
            style={{
              background: 'linear-gradient(135deg, #b8860b 0%, #ffd700 25%, #daa520 50%, #f5c842 75%, #b8860b 100%)',
              backgroundSize: '200% 200%',
            }}
          >
            {/* Animated gold shimmer overlay */}
            <div
              className="absolute inset-0 animate-money-shimmer"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0) 40%, rgba(255,255,255,0.4) 50%, rgba(255,255,255,0) 60%, transparent 100%)',
                backgroundSize: '200% 100%',
              }}
            />

            {/* Inner glow border */}
            <div className="absolute inset-[1px] rounded-[15px]" style={{
              background: 'linear-gradient(135deg, rgba(255,215,0,0.3) 0%, rgba(184,134,11,0.1) 50%, rgba(255,215,0,0.3) 100%)',
            }} />

            {/* Floating money sparkles */}
            <div className="absolute inset-0 overflow-hidden rounded-2xl">
              {sparkles.map((s) => (
                <div
                  key={s.id}
                  className="absolute animate-sparkle"
                  style={{
                    left: `${s.x}%`,
                    top: `${s.y}%`,
                    animationDelay: `${s.delay}s`,
                    width: s.size,
                    height: s.size,
                  }}
                >
                  <svg width={s.size} height={s.size} viewBox="0 0 10 10">
                    <polygon
                      points="5,0 6,4 10,5 6,6 5,10 4,6 0,5 4,4"
                      fill="rgba(255,255,255,0.8)"
                    />
                  </svg>
                </div>
              ))}
            </div>

            {/* Floating $ symbols */}
            <div className="absolute top-1 left-3 text-yellow-900/30 text-xs font-black animate-float" style={{ animationDelay: '0.5s' }}>$</div>
            <div className="absolute top-2 right-4 text-yellow-900/25 text-sm font-black animate-float" style={{ animationDelay: '1.2s' }}>$</div>
            <div className="absolute bottom-2 left-6 text-yellow-900/20 text-xs font-black animate-float" style={{ animationDelay: '2s' }}>₽</div>
            <div className="absolute bottom-1 right-8 text-yellow-900/25 text-xs font-black animate-float" style={{ animationDelay: '0.8s' }}>€</div>

            {/* Button content */}
            <span className="relative z-10 flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-yellow-900/30 backdrop-blur-sm">
                <DollarSign className="w-5 h-5 text-yellow-100 drop-shadow-lg" />
              </span>
              <span className="text-lg font-black text-yellow-950 drop-shadow-sm tracking-wide" style={{ textShadow: '0 1px 2px rgba(255,215,0,0.5)' }}>
                Запустить проект
              </span>
              <ArrowRight className="w-5 h-5 text-yellow-900 group-hover:translate-x-2 transition-transform duration-300" />
            </span>

            {/* Bottom shine line */}
            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-yellow-200/60 to-transparent" />
          </a>

          <a
            href="#portfolio"
            className="px-8 py-4 glass-light text-white font-semibold text-lg rounded-2xl hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
          >
            Смотреть портфолио
          </a>
        </div>

        {/* Floating feature cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          <div className="glass-light rounded-2xl p-5 animate-float group hover:bg-brand-500/10 transition-colors duration-300">
            <div className="w-12 h-12 rounded-xl bg-brand-500/20 flex items-center justify-center mb-3 mx-auto group-hover:scale-110 transition-transform">
              <Rocket className="w-6 h-6 text-brand-400" />
            </div>
            <h3 className="text-white font-bold text-sm mb-1">Быстрый запуск</h3>
            <p className="text-gray-400 text-xs">От идеи до продакшна за дни</p>
          </div>
          <div className="glass-light rounded-2xl p-5 animate-float-delay group hover:bg-purple-500/10 transition-colors duration-300">
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center mb-3 mx-auto group-hover:scale-110 transition-transform">
              <Code className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-white font-bold text-sm mb-1">Чистый код</h3>
            <p className="text-gray-400 text-xs">TypeScript, React, лучшие практики</p>
          </div>
          <div className="glass-light rounded-2xl p-5 animate-float-slow group hover:bg-cyan-500/10 transition-colors duration-300">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-3 mx-auto group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6 text-cyan-400" />
            </div>
            <h3 className="text-white font-bold text-sm mb-1">AI-усиленные</h3>
            <p className="text-gray-400 text-xs">ИИ-интеграции из коробки</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-subtle">
        <div className="w-6 h-10 rounded-full border-2 border-gray-600 flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-brand-400 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}