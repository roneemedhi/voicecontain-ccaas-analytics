import { useMemo, useState } from 'react';
import { SlidersHorizontal, Zap, RotateCcw } from 'lucide-react';
import type { BottleneckFactor } from '@/data';

type Props = {
  factors: BottleneckFactor[];
};

export default function BottleneckSimulator({ factors }: Props) {
  // Each factor has a text input; values typed into them drive the bars in real time.
  const [values, setValues] = useState<Record<string, string>>(
    () => Object.fromEntries(factors.map((f) => [f.key, f.base.toString()]))
  );
  const [activeFactor, setActiveFactor] = useState<string>(factors[0]?.key ?? '');

  const numeric = useMemo(() => {
    const out: Record<string, number> = {};
    for (const f of factors) {
      const raw = values[f.key];
      const n = parseFloat(raw);
      out[f.key] = isNaN(n) ? 0 : Math.max(0, Math.min(100, n));
    }
    return out;
  }, [values, factors]);

  const totalFriction = useMemo(
    () => Math.min(100, Object.values(numeric).reduce((a, b) => a + b, 0) / factors.length),
    [numeric, factors]
  );

  // Projected containment & cost impact derived from simulated friction
  const baseContainment = 78.4;
  const baseCost = 3.92;
  const projectedContainment = Math.max(0, Math.min(100, baseContainment - (totalFriction - 40) * 0.45));
  const projectedCost = Math.max(0, baseCost + (totalFriction - 40) * 0.04);

  const handleChange = (key: string, v: string) => {
    setValues((prev) => ({ ...prev, [key]: v }));
    setActiveFactor(key);
  };

  const reset = () => {
    setValues(Object.fromEntries(factors.map((f) => [f.key, f.base.toString()])));
  };

  const sorted = useMemo(
    () => [...factors].sort((a, b) => numeric[b.key] - numeric[a.key]),
    [factors, numeric]
  );

  return (
    <section className="rounded-2xl border border-ink-700/60 bg-ink-900/60 backdrop-blur-sm shadow-card p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-warn-500/15 text-warn-400 flex items-center justify-center">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-white">Friction Bottleneck Simulator</h2>
            <p className="text-sm text-ink-400">Type a value 0–100 into any factor — bars update live</p>
          </div>
        </div>
        <button
          onClick={reset}
          className="flex items-center gap-1.5 text-xs text-ink-400 hover:text-white transition-colors px-3 py-1.5 rounded-lg border border-ink-700/60 hover:border-ink-600"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset to baseline
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Inputs */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-ink-400 font-medium">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Friction Factors (0–100)
          </div>
          {factors.map((f) => {
            const val = numeric[f.key];
            const isActive = activeFactor === f.key;
            return (
              <div
                key={f.key}
                className={`rounded-xl border p-3 transition-colors ${
                  isActive ? 'border-warn-500/50 bg-warn-500/5' : 'border-ink-700/50 bg-ink-800/30'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-white truncate">{f.label}</div>
                    <div className="text-[11px] text-ink-500 truncate">{f.description}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <input
                      type="text"
                      inputMode="decimal"
                      value={values[f.key]}
                      onChange={(e) => handleChange(f.key, e.target.value)}
                      onFocus={() => setActiveFactor(f.key)}
                      className="w-16 text-right font-mono text-sm bg-ink-900 border border-ink-700 rounded-md px-2 py-1 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/50 transition-colors"
                      aria-label={f.label}
                    />
                    <span className="text-xs text-ink-500 w-4">%</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live bars */}
        <div className="rounded-xl border border-ink-700/50 bg-ink-800/30 p-4">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs uppercase tracking-wider text-ink-400 font-medium">Live Friction Distribution</span>
            <span className="text-xs font-mono text-white">Index {totalFriction.toFixed(0)}</span>
          </div>

          {/* Horizontal bars sorted by impact */}
          <div className="space-y-2.5">
            {sorted.map((f) => {
              const val = numeric[f.key];
              const barColor =
                val >= 70 ? '#ef4444' : val >= 45 ? '#f59e0b' : '#10b981';
              return (
                <div key={f.key} className="group">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] text-ink-300 truncate">{f.label}</span>
                    <span className="text-[11px] font-mono text-white">{val.toFixed(0)}</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-ink-900 overflow-hidden relative">
                    <div
                      className="h-full rounded-full transition-all duration-300 ease-out"
                      style={{
                        width: `${val}%`,
                        background: `linear-gradient(90deg, ${barColor}aa, ${barColor})`,
                        boxShadow: `0 0 12px ${barColor}55`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Projected impact */}
          <div className="mt-5 pt-4 border-t border-ink-700/50 grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-ink-900/50 p-3">
              <div className="text-[10px] uppercase tracking-wider text-ink-400">Projected Containment</div>
              <div className={`text-lg font-mono font-semibold mt-0.5 ${projectedContainment >= baseContainment ? 'text-accent-400' : 'text-warn-400'}`}>
                {projectedContainment.toFixed(1)}%
              </div>
              <div className="text-[10px] text-ink-500">
                {projectedContainment >= baseContainment ? '▲' : '▼'} {(projectedContainment - baseContainment).toFixed(1)} vs now
              </div>
            </div>
            <div className="rounded-lg bg-ink-900/50 p-3">
              <div className="text-[10px] uppercase tracking-wider text-ink-400">Projected Cost / Contact</div>
              <div className={`text-lg font-mono font-semibold mt-0.5 ${projectedCost <= baseCost ? 'text-accent-400' : 'text-err-400'}`}>
                ${projectedCost.toFixed(2)}
              </div>
              <div className="text-[10px] text-ink-500">
                {projectedCost <= baseCost ? '▼' : '▲'} ${Math.abs(projectedCost - baseCost).toFixed(2)} vs now
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
