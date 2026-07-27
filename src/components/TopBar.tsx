import { Bell, Search, Calendar, Download, ChevronDown } from 'lucide-react';

const TopBar = () => {
  return (
    <header className="h-[68px] glass border-b border-line flex items-center justify-between px-8 sticky top-0 z-10">
      {/* Título + contexto */}
      <div className="min-w-0 flex-shrink-0">
        <div className="flex items-center gap-2 text-[11px] font-medium text-ink-3">
          <span>Efletexia</span>
          <span className="text-line">/</span>
          <span className="text-efletex-orange">Hub Analítico</span>
        </div>
        <h1 className="text-[17px] font-bold tracking-tight text-ink leading-snug whitespace-nowrap">
          Centro de Inteligencia Logística
        </h1>
      </div>

      <div className="flex items-center gap-3">
        {/* Búsqueda */}
        <div className="relative hidden lg:block">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-3" size={16} />
          <input
            type="text"
            placeholder="Buscar reportes, rutas, clientes…"
            className="pl-10 pr-14 py-2 rounded-xl bg-surface border border-line text-[13px] w-72 placeholder:text-ink-3 focus:ring-2 focus:ring-efletex-orange/50 focus:border-efletex-orange/40 focus:outline-none focus:bg-card transition-all"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-semibold text-ink-3 bg-card border border-line rounded-md px-1.5 py-0.5">
            ⌘K
          </kbd>
        </div>

        {/* Rango de fechas */}
        <button className="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-xl border border-line bg-card text-[13px] font-medium text-ink-2 hover:border-ink-3/40 hover:text-ink transition-colors">
          <Calendar size={15} className="text-ink-3" />
          Julio 2026
          <ChevronDown size={14} className="text-ink-3" />
        </button>

        {/* Exportar */}
        <button className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-efletex-navy text-white text-[13px] font-semibold hover:bg-efletex-navy-2 transition-colors shadow-card">
          <Download size={15} />
          Exportar
        </button>

        {/* Notificaciones */}
        <button className="relative p-2 rounded-xl text-ink-2 hover:bg-surface hover:text-ink transition-colors">
          <Bell size={19} strokeWidth={1.9} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-efletex-orange rounded-full ring-2 ring-card" />
        </button>

        {/* Perfil */}
        <div className="flex items-center gap-3 pl-4 border-l border-line cursor-pointer group">
          <div className="text-right hidden xl:block">
            <p className="text-[13px] font-semibold text-ink leading-tight group-hover:text-efletex-orange transition-colors">
              Cliente Demo
            </p>
            <p className="text-[11px] text-ink-3">Administrador</p>
          </div>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-efletex-navy to-efletex-navy-3 text-white flex items-center justify-center text-[12px] font-bold ring-2 ring-line">
            CD
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
