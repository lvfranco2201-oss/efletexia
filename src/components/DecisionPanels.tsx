import {
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';

/* ---------- Alertas operativas (datos Cobertura Masters · julio 2026) ---------- */

type Severity = 'bad' | 'warn' | 'ok';

const alerts: { severity: Severity; title: string; detail: string; action: string }[] = [
  {
    severity: 'bad',
    title: 'Corredor Funza – Bogotá con rentabilidad del 1%',
    detail:
      '13 viajes con tarifa proveedor de $10.4M dejaron solo $100K de utilidad. Renegociar tarifa AJE ($8.7M) o reasignar transportista.',
    action: 'Renegociar tarifa',
  },
  {
    severity: 'bad',
    title: 'Margen de tercero cayó de 14.3% a 8.1%',
    detail:
      'La utilidad bruta de terceros perdió 6.3 pts entre junio y julio. Identificar qué corredores o tarifas explican la caída antes del cierre de agosto.',
    action: 'Analizar caída',
  },
  {
    severity: 'warn',
    title: 'Tepeyac (2%) y concentración en Logística Masters (61%)',
    detail:
      'Tepeyac está 7 pts bajo la meta con $12.0M facturados. Logística Masters concentra 197 de 348 fletes: riesgo de dependencia operativa.',
    action: 'Ver plan de acción',
  },
  {
    severity: 'ok',
    title: 'Funza – Funza rinde 26% con Fredy Gamba',
    detail:
      '6 viajes al 26% de rentabilidad, el mejor margen de la red. Evaluar capacidad para ampliar su participación en corredores cortos.',
    action: 'Ver capacidad',
  },
];

const sevStyles: Record<Severity, { icon: React.ElementType; chip: string; bar: string }> = {
  bad: { icon: AlertCircle, chip: 'bg-bad-bg text-bad', bar: 'bg-bad' },
  warn: { icon: AlertTriangle, chip: 'bg-warn-bg text-warn', bar: 'bg-warn' },
  ok: { icon: CheckCircle2, chip: 'bg-ok-bg text-ok', bar: 'bg-ok' },
};

export const AlertsPanel = () => (
  <div className="bg-card rounded-2xl border border-line shadow-card p-5 h-full flex flex-col">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-[15px] font-bold text-ink tracking-tight">Requiere tu decisión</h3>
      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-bad-bg text-bad">
        2 críticas
      </span>
    </div>
    <div className="space-y-3 flex-1">
      {alerts.map((a) => {
        const s = sevStyles[a.severity];
        const Icon = s.icon;
        return (
          <div
            key={a.title}
            className="relative flex gap-3 rounded-xl border border-line p-3.5 pl-4 hover:border-ink-3/40 transition-colors group cursor-pointer"
          >
            <span className={`absolute left-0 top-3 bottom-3 w-[3px] rounded-full ${s.bar}`} />
            <span className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${s.chip}`}>
              <Icon size={16} strokeWidth={2.2} />
            </span>
            <div className="min-w-0">
              <p className="text-[13px] font-semibold text-ink leading-snug">{a.title}</p>
              <p className="mt-0.5 text-[12px] text-ink-2 leading-relaxed">{a.detail}</p>
              <button className="mt-1.5 inline-flex items-center gap-1 text-[12px] font-semibold text-efletex-orange group-hover:gap-1.5 transition-all">
                {a.action} <ArrowUpRight size={13} strokeWidth={2.4} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

/* ---------- Rentabilidad por ofertante (%UtilB · julio 2026) ---------- */

const ofertantes = [
  { name: 'Fredy Gamba', util: 14, fletes: '$9.6M · 12 fl.', status: 'ok' as Severity },
  { name: 'Pedro Miranda', util: 13, fletes: '$45.3M · 8 fl.', status: 'ok' as Severity },
  { name: 'Carlos Cárdenas', util: 11, fletes: '$27.5M · 5 fl.', status: 'ok' as Severity },
  { name: 'Néstor Mauricio Ortiz', util: 10, fletes: '$58.4M · 12 fl.', status: 'ok' as Severity },
  { name: 'Logística Masters SAS', util: 9, fletes: '$1,028M · 197 fl.', status: 'warn' as Severity },
  { name: 'Diana Vieda', util: 7, fletes: '$66.8M · 11 fl.', status: 'warn' as Severity },
  { name: 'Transportes Tepeyac', util: 2, fletes: '$12.0M · 15 fl.', status: 'bad' as Severity },
];

const MAX_UTIL = 15; // escala visual de las barras

export const RoutesPanel = () => (
  <div className="bg-card rounded-2xl border border-line shadow-card p-5 h-full flex flex-col">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-[15px] font-bold text-ink tracking-tight">Rentabilidad por ofertante</h3>
      <button className="text-[12px] font-semibold text-efletex-orange hover:underline underline-offset-2">
        Ver todos
      </button>
    </div>
    <div className="space-y-3.5 flex-1">
      {ofertantes.map((o) => (
        <div key={o.name}>
          <div className="flex items-baseline justify-between mb-1.5">
            <p className="text-[13px] font-semibold text-ink truncate pr-2">{o.name}</p>
            <p className="text-[12px] text-ink-3 tabular whitespace-nowrap">
              {o.fletes} ·{' '}
              <span
                className={`font-bold ${
                  o.status === 'bad' ? 'text-bad' : o.status === 'warn' ? 'text-warn' : 'text-ok'
                }`}
              >
                {o.util}%
              </span>
            </p>
          </div>
          <div className="h-2 rounded-full bg-surface overflow-hidden ring-1 ring-line/60">
            <div
              className={`h-full rounded-full ${
                o.status === 'bad'
                  ? 'bg-gradient-to-r from-red-500 to-red-400'
                  : o.status === 'warn'
                  ? 'bg-gradient-to-r from-amber-500 to-amber-400'
                  : 'bg-gradient-to-r from-emerald-500 to-emerald-400'
              }`}
              style={{ width: `${(o.util / MAX_UTIL) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
    <p className="mt-4 pt-3 border-t border-line text-[11.5px] text-ink-3">
      Meta de red: <span className="font-bold text-ink-2">9%</span> · Promedio julio:{' '}
      <span className="font-bold text-ok">9.1%</span> · Utilidad total:{' '}
      <span className="font-bold text-ink-2">$154.4M</span>
    </p>
  </div>
);

/* ---------- Margen por corredor (página Utilidad · julio 2026) ---------- */

const corredores = [
  { name: 'Funza – Funza', util: 26, detail: '$4.8M · 6 vj.', status: 'ok' as Severity },
  { name: 'Funza – Cali (MPC Ortiz)', util: 11, detail: '$41.4M · 8 vj.', status: 'ok' as Severity },
  { name: 'Funza – Medellín (Tabares)', util: 11, detail: '$34.3M · 8 vj.', status: 'ok' as Severity },
  { name: 'Funza – Cali (Multiglobal)', util: 11, detail: '$20.7M · 4 vj.', status: 'ok' as Severity },
  { name: 'Funza – Bogotá, D.C.', util: 1, detail: '$10.4M · 13 vj.', status: 'bad' as Severity },
];

const MAX_CORR = 30; // escala visual

export const CorridorsPanel = () => (
  <div className="bg-card rounded-2xl border border-line shadow-card p-5 h-full flex flex-col">
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-[15px] font-bold text-ink tracking-tight">Margen por corredor</h3>
      <button className="text-[12px] font-semibold text-efletex-orange hover:underline underline-offset-2">
        Ver todos
      </button>
    </div>
    <div className="space-y-3.5 flex-1">
      {corredores.map((c) => (
        <div key={c.name}>
          <div className="flex items-baseline justify-between mb-1.5">
            <p className="text-[13px] font-semibold text-ink truncate pr-2">{c.name}</p>
            <p className="text-[12px] text-ink-3 tabular whitespace-nowrap">
              {c.detail} ·{' '}
              <span
                className={`font-bold ${
                  c.status === 'bad' ? 'text-bad' : c.status === 'warn' ? 'text-warn' : 'text-ok'
                }`}
              >
                {c.util}%
              </span>
            </p>
          </div>
          <div className="h-2 rounded-full bg-surface overflow-hidden ring-1 ring-line/60">
            <div
              className={`h-full rounded-full ${
                c.status === 'bad'
                  ? 'bg-gradient-to-r from-red-500 to-red-400'
                  : c.status === 'warn'
                  ? 'bg-gradient-to-r from-amber-500 to-amber-400'
                  : 'bg-gradient-to-r from-emerald-500 to-emerald-400'
              }`}
              style={{ width: `${(c.util / MAX_CORR) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
    <p className="mt-4 pt-3 border-t border-line text-[11.5px] text-ink-3">
      Tarifa AJE total: <span className="font-bold text-ink-2">$1,495M</span> · Facturación:{' '}
      <span className="font-bold text-ink-2">$1,697M</span> · TRM:{' '}
      <span className="font-bold text-ink-2">$3,335.5</span>
    </p>
  </div>
);

/* ---------- Insight ---------- */

export const InsightBanner = () => (
  <div className="relative overflow-hidden rounded-2xl border border-efletex-orange/30 bg-gradient-to-r from-orange-50 via-amber-50 to-orange-100/50 p-5 flex items-start gap-4 bg-gradient-animate shadow-sm hover:shadow-md transition-shadow">
    <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px]" />
    <span className="relative z-10 shrink-0 w-11 h-11 rounded-2xl bg-gradient-to-br from-efletex-orange to-amber-500 text-white flex items-center justify-center shadow-pop">
      <Sparkles size={20} />
    </span>
    <div className="relative z-10 flex-1 min-w-0 mt-0.5">
      <p className="text-[13px] font-bold text-ink">Insight del mes</p>
      <p className="mt-0.5 text-[13px] text-ink-2 leading-relaxed">
        Replicar las condiciones de los corredores al <span className="font-bold text-ok">11%</span>{' '}
        (MPC Ortiz, Tabares, Multiglobal) en <span className="font-bold text-ink">Funza – Bogotá</span>{' '}
        (hoy al <span className="font-bold text-bad">1%</span>, 13 viajes) sumaría ~
        <span className="font-bold text-ok">$1.0M</span> de utilidad mensual y ayudaría a recuperar el
        margen de tercero, que cayó de 14.3% a 8.1%.
      </p>
    </div>
    <button className="shrink-0 self-center px-4 py-2 rounded-xl bg-efletex-navy text-white text-[12.5px] font-semibold hover:bg-efletex-navy-2 transition-colors">
      Simular escenario
    </button>
  </div>
);
