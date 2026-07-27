'use client';

import Link from 'next/link';
import Logo from '@/components/Logo';
import { ArrowRight, BarChart3, Truck, Shield, Zap, TrendingUp, Globe, ChevronDown } from 'lucide-react';

const stats = [
  { value: '$1,697M', label: 'Facturado julio', icon: TrendingUp, color: 'text-emerald-400' },
  { value: '348', label: 'Fletes ejecutados', icon: Truck, color: 'text-efletex-orange' },
  { value: '9.1%', label: 'Margen promedio', icon: BarChart3, color: 'text-sky-400' },
  { value: '7+', label: 'Ofertantes activos', icon: Globe, color: 'text-violet-400' },
];

const features = [
  { icon: BarChart3, title: 'Analítica en tiempo real', desc: 'KPIs, márgenes y utilidades actualizados al instante desde Power BI.' },
  { icon: Truck, title: 'Control de flota y rutas', desc: 'Visibilidad total sobre corredores, ofertantes y rentabilidad por viaje.' },
  { icon: Shield, title: 'Alertas inteligentes', desc: 'Detección automática de anomalías y decisiones críticas priorizadas.' },
  { icon: Zap, title: 'Decisiones inmediatas', desc: 'Insights accionables que reducen el tiempo de reacción operativa.' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-efletex-navy overflow-x-hidden">

      {/* ══════════════════════════════════════════
          HERO — Video de fondo a pantalla completa
      ══════════════════════════════════════════ */}
      <section className="relative h-screen min-h-[680px] flex flex-col overflow-hidden">

        {/* ── Fondo animado aurora + grid cinemático ── */}
        <div className="absolute inset-0 z-0 overflow-hidden aurora-bg">
          {/* Grid de perspectiva con drift */}
          <div className="absolute inset-0 perspective-grid opacity-80" />
          {/* Scan line cinemático */}
          <div className="absolute inset-0 scan-line pointer-events-none" />
          {/* Video de camiones si está disponible (mejora progresiva) */}
          <video
            autoPlay muted loop playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-luminosity"
          >
            <source src="/truck-bg.mp4" type="video/mp4" />
          </video>
          {/* Orbe naranja superior */}
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[400px] rounded-full bg-efletex-orange/10 blur-[80px] pointer-events-none float-slow" />
          {/* Orbe azul inferior */}
          <div className="absolute bottom-0 right-0 w-[600px] h-[400px] rounded-full bg-sky-600/8 blur-[100px] pointer-events-none float" />
          {/* Gradientes de transición */}
          <div className="absolute top-0 inset-x-0 h-48 bg-gradient-to-b from-[#0c1433] via-transparent to-transparent" />
          <div className="absolute bottom-0 inset-x-0 h-64 bg-gradient-to-t from-efletex-navy to-transparent" />
        </div>

        {/* Textura de puntos */}
        <div className="absolute inset-0 z-[1] bg-dots opacity-30 pointer-events-none" />

        {/* Orbes decorativos */}
        <div className="absolute top-32 right-1/4 w-96 h-96 rounded-full bg-efletex-orange/12 blur-3xl z-[1] float-slow pointer-events-none" />
        <div className="absolute top-1/2 left-10 w-64 h-64 rounded-full bg-sky-500/8 blur-3xl z-[1] float pointer-events-none" />

        {/* Navbar */}
        <nav className="relative z-10 flex items-center justify-between px-10 pt-8 rise">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl px-5 py-2.5 border border-white/15 shadow-pop">
            <Logo />
          </div>
          <Link
            href="/dashboard"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 text-white text-[13px] font-semibold hover:bg-white/20 transition-all duration-200"
          >
            Ir al panel
            <ArrowRight size={15} />
          </Link>
        </nav>

        {/* Contenido Hero */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 pb-16">

          {/* Badge animado */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-efletex-orange/15 border border-efletex-orange/40 backdrop-blur-sm mb-8 rise rise-1">
            <span className="w-2 h-2 rounded-full bg-efletex-orange animate-pulse" />
            <span className="text-[12px] font-bold text-efletex-orange uppercase tracking-[0.18em]">
              Plataforma de Inteligencia Logística · Colombia
            </span>
          </div>

          {/* Título principal */}
          <h1 className="max-w-4xl text-[56px] sm:text-[68px] md:text-[82px] font-black tracking-tight leading-[1.0] text-white mb-6 rise rise-2">
            Inteligencia{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-efletex-orange via-amber-400 to-orange-300 bg-gradient-animate" style={{ filter: 'drop-shadow(0 0 20px rgba(249,115,22,0.5))' }}>
              logística
            </span>
            <br />
            <span className="text-white/90">en tiempo real</span>
          </h1>

          {/* Subtítulo */}
          <p className="max-w-lg text-[18px] text-slate-300/90 leading-relaxed mb-10 rise rise-3">
            Visualiza, analiza y actúa sobre cada flete, corredor y ofertante — todo desde un solo panel.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-16 rise rise-4">
            <Link
              href="/dashboard"
              className="group flex items-center gap-3 px-8 py-4 rounded-2xl bg-efletex-orange text-white text-[15px] font-bold shadow-pop hover:bg-efletex-orange-hover hover-glow-orange transition-all duration-300"
            >
              Ingresar al reporte
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <a
              href="#stats"
              className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white text-[15px] font-semibold hover:bg-white/20 transition-all duration-200"
            >
              Conocer más
            </a>
          </div>

          {/* Scroll indicator */}
          <a href="#stats" className="flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300 transition-colors duration-200 rise rise-5">
            <span className="text-[11px] font-medium uppercase tracking-widest">Explorar</span>
            <ChevronDown size={18} className="animate-bounce" />
          </a>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          STATS STRIP
      ══════════════════════════════════════════ */}
      <div id="stats" className="bg-efletex-navy py-16 px-6">
        <div className="max-w-5xl mx-auto mb-12">
          <div className="h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-5">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.label}
                className="group relative glass-dark rounded-2xl p-6 text-center border border-white/10 hover:border-white/25 hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <Icon size={22} className={`mx-auto mb-3 ${s.color} relative z-10`} />
                <p className={`text-[32px] font-black tabular leading-none ${s.color} relative z-10`}>{s.value}</p>
                <p className="text-[12px] font-medium text-slate-400 mt-2 relative z-10">{s.label}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* ══════════════════════════════════════════
          FEATURES
      ══════════════════════════════════════════ */}
      <section id="features" className="bg-efletex-navy py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-efletex-orange mb-3">Capacidades</p>
            <h2 className="text-[38px] font-black text-white tracking-tight">
              Todo lo que necesitas en un solo lugar
            </h2>
            <p className="mt-3 text-slate-400 text-[16px] max-w-md mx-auto">
              Desde alertas operativas hasta análisis de márgenes — sin cambiar de herramienta.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.title}
                  className="group relative rounded-2xl p-7 border border-white/10 hover:border-efletex-orange/40 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                  style={{ background: 'rgba(255,255,255,0.04)' }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-efletex-orange/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="relative z-10 w-11 h-11 rounded-xl bg-efletex-orange/15 flex items-center justify-center mb-5 group-hover:bg-efletex-orange/25 transition-colors">
                    <Icon size={20} className="text-efletex-orange" />
                  </span>
                  <h3 className="relative z-10 text-[17px] font-bold text-white mb-2">{f.title}</h3>
                  <p className="relative z-10 text-[14px] text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          CTA FINAL
      ══════════════════════════════════════════ */}
      <section className="bg-efletex-navy pb-24 px-6">
        <div className="max-w-2xl mx-auto">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-16" />
          <div
            className="relative rounded-3xl p-12 text-center overflow-hidden border border-white/10"
            style={{ background: 'linear-gradient(135deg, rgba(249,115,22,0.08) 0%, rgba(16,25,63,0.8) 60%, rgba(249,115,22,0.04) 100%)' }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-efletex-orange/10 blur-3xl pointer-events-none float-slow" />
            <p className="relative z-10 text-[11px] font-bold uppercase tracking-[0.22em] text-efletex-orange mb-3">Listo para empezar</p>
            <h3 className="relative z-10 text-[34px] font-black text-white mb-2 tracking-tight">Accede al panel ahora</h3>
            <p className="relative z-10 text-slate-400 text-[15px] mb-8">Datos actualizados · julio 2026 · TRM $3,335.5</p>
            <Link
              href="/dashboard"
              className="relative z-10 group inline-flex items-center gap-3 px-9 py-4 rounded-2xl bg-efletex-orange text-white text-[15px] font-bold shadow-pop hover:bg-efletex-orange-hover hover-glow-orange transition-all duration-300"
            >
              Ingresar al reporte
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <div className="bg-efletex-navy border-t border-white/[0.06] py-6 text-center">
        <p className="text-[12px] text-slate-600">© 2026 Efletexia · Plataforma de Inteligencia Logística</p>
      </div>
    </div>
  );
}
