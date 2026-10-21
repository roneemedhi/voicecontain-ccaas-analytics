import { ShieldCheck, Activity, DollarSign, Gauge } from 'lucide-react';
import JourneyFunnel from '@/components/JourneyFunnel';
import KpiModule from '@/components/KpiModule';
import BottleneckSimulator from '@/components/BottleneckSimulator';
import { DATA } from '@/data';

function App() {
  const k = DATA.kpis;
  return (
    <div className="min-h-screen bg-grid text-ink-100">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-ink-800/80 bg-ink-950/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-400 to-accent-500 flex items-center justify-center shadow-glow">
              <Activity className="w-5 h-5 text-ink-950" />
            </div>
            <div>
              <div className="text-base font-bold tracking-tight text-white">
                Voice<span className="text-gradient-brand">Contain</span>
              </div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-ink-400">Customer Service Analytics</div>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-xs text-ink-400">
              <span className="relative flex w-2 h-2">
                <span className="animate-ping absolute inline-flex w-full h-full rounded-full bg-accent-500 opacity-60" />
                <span className="relative inline-flex w-2 h-2 rounded-full bg-accent-500" />
              </span>
              Live • Q4 2026
            </div>
            <div className="h-6 w-px bg-ink-700" />
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-ink-700 flex items-center justify-center text-[11px] font-semibold text-white">
                AK
              </div>
              <span className="text-sm text-ink-200">Ops Lead</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Title row */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Containment Command Center
            </h1>
            <p className="text-sm text-ink-400 mt-1">
              Track, simulate, and optimize how every contact resolves — from IVR to executive escalation.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-ink-400">
            <Gauge className="w-4 h-4" />
            <span>Last synced 2 min ago</span>
          </div>
        </div>

        {/* Funnel */}
        <JourneyFunnel stages={DATA.funnel} />

        {/* KPI modules */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <KpiModule
            title="Containment Rate"
            icon={<ShieldCheck className="w-5 h-5" />}
            value={k.containment.value}
            suffix="%"
            delta={k.containment.delta}
            target={k.containment.target}
            trend={k.containment.trend}
            dataKey="containment"
            accent="#22d3ee"
          />
          <KpiModule
            title="First-Contact Resolution"
            icon={<Activity className="w-5 h-5" />}
            value={k.fcr.value}
            suffix="%"
            delta={k.fcr.delta}
            target={k.fcr.target}
            trend={k.fcr.trend}
            dataKey="fcr"
            accent="#34d399"
          />
          <KpiModule
            title="Cost to Serve"
            icon={<DollarSign className="w-5 h-5" />}
            value={k.costToServe.value}
            prefix="$"
            delta={k.costToServe.delta}
            target={k.costToServe.target}
            trend={k.costToServe.trend}
            dataKey="costToServe"
            invertDelta
            accent="#fbbf24"
            decimals={2}
          />
        </div>

        {/* Bottleneck simulator */}
        <BottleneckSimulator factors={DATA.bottlenecks} />

        {/* Footer */}
        <footer className="pt-4 pb-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-ink-500">
          <span>VoiceContain Analytics — interactive prototype with embedded mock data</span>
          <span>Click funnel stages to inspect · Type into simulator to project impact</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
