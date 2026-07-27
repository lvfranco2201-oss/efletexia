import { TrendingUp, TrendingDown } from 'lucide-react';

type Tone = 'ok' | 'warn' | 'bad' | 'neutral';

export type KpiCardProps = {
  label: string;
  value: string;
  icon: React.ElementType;
  /** Texto del chip (delta, dato derivado, etc.) */
  chip: string;
  chipTone: Tone;
  /** Flecha opcional en el chip */
  trend?: 'up' | 'down';
  spark: number[];
  sparkTone?: Tone;
  hint: string;
  className?: string;
};

const toneChip: Record<Tone, string> = {
  ok: 'bg-ok-bg text-ok',
  warn: 'bg-warn-bg text-warn',
  bad: 'bg-bad-bg text-bad',
  neutral: 'bg-surface text-ink-2 ring-1 ring-line',
};

const toneColor: Record<Tone, string> = {
  ok: 'var(--color-ok)',
  warn: 'var(--color-warn)',
  bad: 'var(--color-bad)',
  neutral: 'var(--color-efletex-orange)',
};

const toneText: Record<Tone, string> = {
  ok: 'text-ok',
  warn: 'text-warn',
  bad: 'text-bad',
  neutral: 'text-efletex-orange',
};

const Sparkline = ({ data, tone }: { data: number[]; tone: Tone }) => {
  const w = 120;
  const h = 36;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => ({
    x: (i / (data.length - 1)) * w,
    y: h - 4 - ((v - min) / range) * (h - 8),
  }));
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const area = `${line} L${w},${h} L0,${h} Z`;
  const color = toneColor[tone];
  const id = `sg-${tone}`;

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible" aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.22" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${id})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={pts[pts.length - 1].x} cy={pts[pts.length - 1].y} r="3" fill={color} stroke="white" strokeWidth="1.5" />
    </svg>
  );
};

const KpiCard = ({
  label,
  value,
  icon: Icon,
  chip,
  chipTone,
  trend,
  spark,
  sparkTone = 'neutral',
  hint,
  className = '',
}: KpiCardProps) => {
  const TrendIcon = trend === 'down' ? TrendingDown : TrendingUp;
  return (
    <div
      className={`group relative overflow-hidden bg-card rounded-2xl border border-line shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 p-5 ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-transparent to-ink/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <span className={`w-6 h-6 rounded-md flex items-center justify-center bg-card shadow-sm border border-line ${toneText[sparkTone]}`}>
              <Icon size={13} strokeWidth={2.5} />
            </span>
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-ink-3">{label}</p>
          </div>
          <p className="mt-1 text-[28px] leading-none font-bold tracking-tight text-ink tabular">{value}</p>
          <div className="mt-3 flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11.5px] font-bold tabular ${toneChip[chipTone]}`}
            >
              {trend && <TrendIcon size={12} strokeWidth={2.5} />}
              {chip}
            </span>
            <span className="text-[11.5px] text-ink-3">{hint}</span>
          </div>
        </div>
        <div className="shrink-0 pt-1">
          <Sparkline data={spark} tone={sparkTone} />
        </div>
      </div>
    </div>
  );
};

export default KpiCard;
