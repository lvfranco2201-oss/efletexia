import Link from 'next/link';
import Logo from './Logo';
import {
  LayoutDashboard,
  Settings,
  PieChart,
  Users,
  HelpCircle,
  LogOut,
  Truck,
  Map,
  FileBarChart,
  TrendingUp,
  Activity,
} from 'lucide-react';

const navMain = [
  { label: 'Hub Analítico', icon: LayoutDashboard, active: true, badge: undefined },
  { label: 'Ventas y Operaciones', icon: PieChart, badge: undefined },
  { label: 'Flota y Rutas', icon: Truck, badge: '2' },
  { label: 'Cobertura', icon: Map, badge: undefined },
  { label: 'Reportes', icon: FileBarChart, badge: '5' },
];

const navAdmin = [
  { label: 'Directorio Clientes', icon: Users },
  { label: 'Configuración', icon: Settings },
];

const NavItem = ({
  label,
  icon: Icon,
  active,
  badge,
}: {
  label: string;
  icon: React.ElementType;
  active?: boolean;
  badge?: string;
}) => (
  <Link
    href="/dashboard"
    className={
      active
        ? 'relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-white/15 to-white/5 text-white font-semibold text-[13.5px] ring-1 ring-white/15 shadow-sm'
        : 'group flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-400 hover:bg-white/[0.06] hover:text-white text-[13.5px] font-medium transition-all duration-200'
    }
  >
    {active && (
      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 rounded-full bg-efletex-orange shadow-[0_0_8px_rgba(249,115,22,0.8)]" />
    )}
    <span className={`shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-200 ${
      active
        ? 'bg-efletex-orange/20'
        : 'bg-transparent group-hover:bg-white/[0.08]'
    }`}>
      <Icon
        size={16}
        strokeWidth={active ? 2.2 : 1.8}
        className={active ? 'text-efletex-orange' : 'text-slate-500 group-hover:text-efletex-orange transition-colors duration-200'}
      />
    </span>
    <span className="flex-1">{label}</span>
    {badge && (
      <span className="shrink-0 min-w-[18px] h-[18px] rounded-full bg-efletex-orange/20 text-efletex-orange text-[10px] font-bold flex items-center justify-center px-1">
        {badge}
      </span>
    )}
  </Link>
);

const Sidebar = () => {
  return (
    <aside className="w-[264px] h-screen bg-efletex-navy text-white flex flex-col fixed left-0 top-0 z-20 overflow-hidden">
      {/* Textura de puntos sutil */}
      <div className="absolute inset-0 bg-dots pointer-events-none" />
      {/* Resplandor superior naranja */}
      <div className="absolute top-0 inset-x-0 h-56 bg-gradient-to-b from-efletex-orange/[0.10] to-transparent pointer-events-none" />
      {/* Línea decorativa lateral brillante */}
      <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-transparent via-white/[0.08] to-transparent pointer-events-none" />

      {/* Logo — click vuelve al home */}
      <div className="relative px-5 pt-6 pb-5">
        <Link href="/">
          <div className="px-1 flex items-center hover:opacity-80 transition-opacity">
            <Logo />
          </div>
        </Link>
        {/* Mini stats debajo del logo */}
        <div className="mt-4 grid grid-cols-2 gap-2">
          <div className="bg-white/[0.06] rounded-xl px-3 py-2 ring-1 ring-white/10">
            <div className="flex items-center gap-1.5 mb-0.5">
              <TrendingUp size={10} className="text-ok" />
              <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Utilidad</p>
            </div>
            <p className="text-[14px] font-bold text-white tabular">9.1%</p>
          </div>
          <div className="bg-white/[0.06] rounded-xl px-3 py-2 ring-1 ring-white/10">
            <div className="flex items-center gap-1.5 mb-0.5">
              <Activity size={10} className="text-efletex-orange" />
              <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider">Fletes</p>
            </div>
            <p className="text-[14px] font-bold text-white tabular">348</p>
          </div>
        </div>
      </div>

      {/* Divisor con gradiente */}
      <div className="mx-4 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mb-3" />

      {/* Navegación */}
      <nav className="relative flex-1 px-4 overflow-y-auto">
        <p className="px-2 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-600">
          Análisis
        </p>
        <div className="space-y-1">
          {navMain.map((item) => (
            <NavItem key={item.label} {...item} />
          ))}
        </div>

        <p className="px-2 pt-5 pb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-600">
          Gestión
        </p>
        <div className="space-y-1">
          {navAdmin.map((item) => (
            <NavItem key={item.label} {...item} />
          ))}
        </div>
      </nav>

      {/* Estado del sistema */}
      <div className="relative mx-4 mb-3 rounded-xl bg-gradient-to-r from-emerald-900/30 to-emerald-800/10 ring-1 ring-emerald-500/20 px-4 py-3">
        <div className="flex items-center gap-2 text-[12px] font-semibold text-emerald-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 pulse-dot" />
          Sistemas operativos
        </div>
        <p className="mt-0.5 text-[11px] text-slate-500">Sincronizado · hace 4 min</p>
      </div>

      {/* Pie */}
      <div className="relative px-4 pb-5 pt-2 border-t border-white/[0.06] space-y-0.5">
        <button className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-400 hover:bg-white/[0.06] hover:text-white text-[13px] font-medium transition-all duration-200 text-left group">
          <span className="w-7 h-7 rounded-lg flex items-center justify-center group-hover:bg-white/[0.08] transition-all">
            <HelpCircle size={16} strokeWidth={1.8} />
          </span>
          Centro de Soporte
        </button>
        <button className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 text-[13px] font-medium transition-all duration-200 text-left group">
          <span className="w-7 h-7 rounded-lg flex items-center justify-center group-hover:bg-red-500/10 transition-all">
            <LogOut size={16} strokeWidth={1.8} />
          </span>
          Cerrar Sesión
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
