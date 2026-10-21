import { useMemo, useState } from 'react';
import { TrendingUp, TrendingDown, Target } from 'lucide-react';
import type { KpiTrend } from '@/data';

type KpiProps = {
  title: string;
  icon: React.ReactNode;
  value: number;
  suffix?: string;
  prefix?: string;
  delta: number;
  target: number;
  trend: KpiTrend[];
  dataKey: keyof KpiTrend;
  invertDelta?: boolean; // true when lower is better (cost)
  accent: string; // hex for chart
  decimals?: number;
};

export default function KpiModule({
  title,
  icon,
  value,
  suffix = '',
  prefix = '',
  delta,
  target,
  trend,
  dataKey,
  invertDelta = false,
  accent,
  decimals = 1,
}: KpiProps) {
  const [hover, setHover] = useState<number | null>(null);

  const points = trend.map((t) => t[dataKey] as number);
  const max = Math.max(...points) * 1.05;
  const min = Math.min(...points) * 0.95;
  const range = max - min || 1;

  const w = 100;
  const h = 36;

  const path = useMemo(() => {
    const stepX = w / (points.length - 1);
    return points
      .map((p, i) => {
        const x = i * stepX;
        const y = h - ((p - min) / range) * h;
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`;
      })
      .join(' ');
  }, [points, min, range]);

  const areaPath = `${path} L${w},${h} L0,${h} Z`;

  const goodDelta = invertDelta ? delta < 0 : delta > 0;
  const targetPct = Math.min(100, (value / target) * 100);
  const meetsTarget = invertDelta ? value <= target : value >= target;

  return (
    <div className="group relative rounded-2xl border border-ink-700/60 bg-ink-900/60 backdrop-blur-sm shadow-card p-5 hover:border-ink-600 transition-colors duration-300">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2.5">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ background: `${accent}22`, color: accent }}
          >
            {icon}
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider text-ink-400 font-medium">{title}</div>
            <div className="text-2xl font-mono font-semibold text-white mt-0.5">
              {prefix}
              {value.toFixed(decimals)}
              {suffix}
            </div>
          </div>
        </div>
        <div
          className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
            goodDelta ? 'bg-accent-500/15 text-accent-400' : 'bg-err-500/15 text-err-400'
          }`}
        >
          {goodDelta ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
          {Math.abs(delta).toFixed(decimals)}
          {suffix}
        </div>
      </div>

      {/* Sparkline */}
      <div className="relative h-[44px]">
        <svg
          viewBox={`0 0 ${w} ${h}`}
          preserveAspectRatio="none"
          className="w-full h-full overflow-visible"
          onMouseLeave={() => setHover(null)}
        >
          <defs>
            <linearGradient id={`grad-${title}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity="0.35" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={areaPath} fill={`url(#grad-${title})`} />
          <path d={path} fill="none" stroke={accent} strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          {trend.map((_, i) => {
            const stepX = w / (points.length - 1);
            const x = i * stepX;
            const y = h - ((points[i] - min) / range) * h;
            return (
              <rect
                key={i}
                x={x - stepX / 2}
                y={0}
                width={stepX}
                height={h}
                fill="transparent"
                onMouseEnter={() => setHover(i)}
              />
            );
          })}
          {hover !== null && (
            <circle
              cx={(w / (points.length - 1)) * hover}
              cy={h - ((points[hover] - min) / range) * h}
              r="2.5"
              fill={accent}
              stroke="#0a0f1f"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          )}
        </svg>
        {hover !== null && (
          <div
            className="absolute -translate-x-1/2 bottom-full mb-1 px-2 py-1 rounded-md bg-ink-700 text-[11px] text-white whitespace-nowrap pointer-events-none z-10"
            style={{ left: `${(hover / (points.length - 1)) * 100}%` }}
          >
            {trend[hover].month}: {prefix}
            {points[hover].toFixed(decimals)}
            {suffix}
          </div>
        )}
      </div>

      <div className="flex justify-between mt-1 px-0.5">
        {trend.map((t) => (
          <span key={t.month} className="text-[9px] text-ink-500">
            {t.month}
          </span>
        ))}
      </div>

      {/* Target progress */}
      <div className="mt-3 pt-3 border-t border-ink-700/50">
        <div className="flex items-center justify-between mb-1.5">
          <span className="flex items-center gap-1 text-[11px] text-ink-400">
            <Target className="w-3 h-3" />
            Target {prefix}
            {target.toFixed(decimals)}
            {suffix}
          </span>
          <span className={`text-[11px] font-mono ${meetsTarget ? 'text-accent-400' : 'text-warn-400'}`}>
            {targetPct.toFixed(0)}%
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-ink-800 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700 ease-out"
            style={{
              width: `${Math.min(100, targetPct)}%`,
              background: meetsTarget ? accent : '#f59e0b',
            }}
          />
        </div>
      </div>
    </div>
  );
}
