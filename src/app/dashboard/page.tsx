import PowerBIPlaceholder from '@/components/PowerBIPlaceholder';
import KpiCard from '@/components/KpiCard';
import { AlertsPanel, RoutesPanel, CorridorsPanel, InsightBanner } from '@/components/DecisionPanels';
import { Maximize2, RefreshCcw, SlidersHorizontal, BarChart3, Truck, DollarSign, Activity, PieChart } from 'lucide-react';

// Datos Cobertura Masters · julio 2026 (COP)
const kpis = [
  {
    label: 'Fletes ejecutados',
    value: '$1,697M',
    icon: Truck,
    chip: '348 fletes',
    chipTone: 'neutral' as const,
    spark: [210, 395, 560, 780, 990, 1240, 1480, 1697],
    sparkTone: 'neutral' as const,
    hint: 'acumulado julio · COP',
  },
  {
    label: 'Utilidad bruta VFE',
    value: '$154.4M',
    icon: DollarSign,
    chip: '9.1% margen',
    chipTone: 'ok' as const,
    spark: [19, 36, 51, 71, 90, 113, 135, 154],
    sparkTone: 'ok' as const,
    hint: 'acumulado julio',
  },
  {
    label: 'Margen tercero',
    value: '8.1%',
    icon: Activity,
    chip: '-6.3 pts vs junio',
    chipTone: 'bad' as const,
    trend: 'down' as const,
    spark: [14.33, 13.1, 11.9, 10.8, 9.9, 9.2, 8.6, 8.07],
    sparkTone: 'bad' as const,
    hint: 'junio: 14.3%',
  },
  {
    label: 'Concentración ofertante',
    value: '61%',
    icon: PieChart,
    chip: 'Logística Masters',
    chipTone: 'warn' as const,
    spark: [55, 57, 60, 58, 62, 61, 63, 61],
    sparkTone: 'warn' as const,
    hint: 'de la facturación total',
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6 pb-4">
      {/* Encabezado de bienvenida con Video Background */}
      <div className="relative rise overflow-hidden rounded-3xl p-8 shadow-card border border-line/60 bg-card">
        <div className="absolute inset-0 z-0 overflow-hidden rounded-3xl pointer-events-none">
          <video
            autoPlay muted loop playsInline
            className="absolute top-1/2 left-1/2 w-full h-full object-cover -translate-x-1/2 -translate-y-1/2 opacity-50"
          >
            <source src="/truck-bg.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-card via-card/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-card/40 to-transparent" />
        </div>
        <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full glass border-efletex-orange/20 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-efletex-orange animate-pulse" />
              <p className="text-[12px] font-semibold text-efletex-orange uppercase tracking-wider">Centro de Inteligencia</p>
            </div>
            <p className="text-[13px] font-medium text-ink-3">Viernes, 24 de julio de 2026</p>
            <h2 className="mt-1 text-[32px] leading-tight font-bold tracking-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-efletex-navy to-efletex-orange">Buenos días, Juan</span>{' '}
              <br className="hidden sm:block" />
              <span className="text-ink-3 font-medium text-[26px]">julio cerró con</span>{' '}
              <span className="text-ok font-extrabold text-[28px]">$1,697M ejecutados</span>
            </h2>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center gap-2 text-[12px] text-ink-3 font-medium bg-surface/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-line/50">
              <span className="w-1.5 h-1.5 rounded-full bg-bad pulse-dot" />
              1 Alerta Crítica Detectada
            </div>
            <div className="flex items-center gap-2 text-[12px] text-ink-3 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-ok pulse-dot" />
              Datos al 8 de julio de 2026 · TRM $3,335.5
            </div>
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((k, i) => (
          <KpiCard key={k.label} {...k} className={`rise rise-${i + 1}`} />
        ))}
      </div>

      {/* Insight IA */}
      <div className="rise rise-3">
        <InsightBanner />
      </div>

      {/* Paneles de decisión */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-7 gap-4">
        <div className="xl:col-span-3 lg:col-span-2 rise rise-4">
          <AlertsPanel />
        </div>
        <div className="xl:col-span-2 rise rise-5">
          <RoutesPanel />
        </div>
        <div className="xl:col-span-2 rise rise-5">
          <CorridorsPanel />
        </div>
      </div>

      {/* Centro de mando: Power BI */}
      <section className="rise rise-5 bg-card rounded-2xl border border-line shadow-card overflow-hidden">
        <div className="h-[3px] w-full bg-gradient-to-r from-efletex-navy via-efletex-orange to-amber-400" />
        <div className="px-6 py-5 border-b border-line flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-efletex-orange to-amber-500 flex items-center justify-center shadow-sm shrink-0">
              <BarChart3 size={17} className="text-white" strokeWidth={2.3} />
            </span>
            <div>
              <h2 className="text-[17px] font-bold tracking-tight text-ink">Centro de Mando Analítico</h2>
              <p className="text-[13px] text-ink-3 mt-0.5">
                Explora y filtra toda la operación en profundidad con Power BI.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-line bg-card text-[13px] font-medium text-ink-2 hover:border-ink-3/40 hover:text-ink transition-colors">
              <SlidersHorizontal size={15} className="text-ink-3" />
              Filtros
            </button>
            <button className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-line bg-card text-[13px] font-medium text-ink-2 hover:border-ink-3/40 hover:text-ink transition-colors">
              <RefreshCcw size={15} className="text-ink-3" />
              Actualizar
            </button>
            <button className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-efletex-orange text-white text-[13px] font-semibold hover:bg-efletex-orange-hover transition-colors shadow-card hover-glow-orange">
              <Maximize2 size={15} />
              Pantalla completa
            </button>
          </div>
        </div>
        <div className="p-4">
          <PowerBIPlaceholder />
        </div>
      </section>
    </div>
  );
}
