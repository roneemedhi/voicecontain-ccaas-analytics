import { useState } from 'react';
import * as Icons from 'lucide-react';
import type { FunnelStage } from '@/data';

type Props = {
  stages: FunnelStage[];
};

function pct(n: number, d: number) {
  return d === 0 ? 0 : (n / d) * 100;
}

function fmt(n: number) {
  return n.toLocaleString('en-US');
}

const stageColors = [
  'from-brand-500 to-brand-600',
  'from-cyan-500 to-teal-500',
  'from-amber-500 to-orange-500',
  'from-rose-500 to-pink-500',
  'from-red-500 to-red-600',
];

export default function JourneyFunnel({ stages }: Props) {
  const [active, setActive] = useState<number>(0);
  const [hover, setHover] = useState<number | null>(null);

  const totalEntered = stages[0]?.entered ?? 1;
  const stage = stages[active];

  return (
    <section className="rounded-2xl border border-ink-700/60 bg-ink-900/60 backdrop-blur-sm shadow-card p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-white">Stepped Customer-Journey Funnel</h2>
          <p className="text-sm text-ink-400">Touchpoints from entry through containment or escalation</p>
        </div>
        <div className="flex items-center gap-4 text-xs text-ink-400">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-accent-500" /> Contained</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-err-500" /> Escalated</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-brand-500" /> Volume</span>
        </div>
      </div>

      {/* Funnel segments */}
      <div className="flex items-stretch gap-1 overflow-x-auto pb-2">
        {stages.map((s, i) => {
          const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[s.icon] ?? Icons.Circle;
          const widthPct = pct(s.entered, totalEntered);
          const containPct = pct(s.contained, s.entered);
          const isActive = i === active;
          const isHover = hover === i;
          return (
            <button
              key={s.id}
              onClick={() => setActive(i)}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              className="group relative flex-1 min-w-[120px] text-left transition-transform duration-300"
              style={{ flex: `0 0 ${Math.max(120, widthPct * 2)}%` }}
            >
              <div
                className={`funnel-seg ${
                  i === 0 ? 'funnel-seg-first' : ''
                } ${i === stages.length - 1 ? 'funnel-seg-last' : ''} h-24 sm:h-28 flex items-center justify-center gap-2 bg-gradient-to-br ${
                  stageColors[i % stageColors.length]
                } ${isActive ? 'ring-2 ring-white/60 ring-offset-2 ring-offset-ink-900' : ''} ${
                  isHover ? 'brightness-110' : 'opacity-90'
                } transition-all duration-300`}
              >
                <Icon className="w-5 h-5 text-white/90 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] uppercase tracking-wider text-white/70 font-medium truncate">
                    Stage {i + 1}
                  </div>
                  <div className="text-sm font-semibold text-white truncate">{s.label}</div>
                </div>
              </div>
              <div className="mt-2 px-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs text-ink-400">In</span>
                  <span className="text-sm font-mono font-semibold text-white">{fmt(s.entered)}</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-ink-800 overflow-hidden">
                  <div
                    className="h-full bg-accent-500 transition-all duration-500"
                    style={{ width: `${containPct}%` }}
                  />
                </div>
                <div className="flex items-baseline justify-between mt-1">
                  <span className="text-[10px] text-ink-500">contain {containPct.toFixed(0)}%</span>
                  <span className="text-[10px] text-err-400">{pct(s.escalated, s.entered).toFixed(0)}% esc.</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Connector flow line */}
      <div className="relative h-px bg-gradient-to-r from-brand-500/0 via-brand-500/40 to-err-500/40 mt-3" />

      {/* Detail panel */}
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 animate-slide-in" key={stage.id}>
        <Metric label="Entered" value={fmt(stage.entered)} sub="contacts" tone="brand" />
        <Metric label="Contained" value={fmt(stage.contained)} sub={`${pct(stage.contained, stage.entered).toFixed(1)}% of stage`} tone="accent" />
        <Metric label="Escalated" value={fmt(stage.escalated)} sub={`${pct(stage.escalated, stage.entered).toFixed(1)}% of stage`} tone="err" />
        <Metric label="Avg Handle" value={stage.avgHandleSec < 60 ? `${stage.avgHandleSec}s` : `${(stage.avgHandleSec / 60).toFixed(1)}m`} sub="per contact" tone="neutral" />
        <Metric label="Cost / Contact" value={`$${stage.costPerContact.toFixed(2)}`} sub="USD" tone="warn" />
      </div>

      {/* Friction indicator */}
      <div className="mt-5">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-medium text-ink-300">Friction Score</span>
          <span className="text-xs font-mono text-white">{stage.friction}/100</span>
        </div>
        <div className="h-2 rounded-full bg-ink-800 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700 ease-out"
            style={{
              width: `${stage.friction}%`,
              background: `linear-gradient(90deg, #10b981 0%, #f59e0b ${stage.friction > 50 ? '50%' : '100%'}, #ef4444 ${stage.friction > 75 ? '80%' : '100%'})`,
            }}
          />
        </div>
      </div>
    </section>
  );
}

function Metric({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  tone: 'brand' | 'accent' | 'err' | 'warn' | 'neutral';
}) {
  const tones: Record<string, string> = {
    brand: 'text-brand-300',
    accent: 'text-accent-400',
    err: 'text-err-400',
    warn: 'text-warn-400',
    neutral: 'text-ink-200',
  };
  return (
    <div className="rounded-xl border border-ink-700/50 bg-ink-800/40 p-3">
      <div className="text-[10px] uppercase tracking-wider text-ink-400 font-medium">{label}</div>
      <div className={`text-xl font-mono font-semibold mt-0.5 ${tones[tone]}`}>{value}</div>
      <div className="text-[11px] text-ink-500 mt-0.5">{sub}</div>
    </div>
  );
}
