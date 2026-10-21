export type FunnelStage = {
  id: string;
  label: string;
  icon: string; // lucide icon name
  entered: number; // contacts entering this stage
  contained: number; // resolved at this stage
  escalated: number; // moved to next stage
  avgHandleSec: number; // average handle time
  costPerContact: number; // dollars
  friction: number; // 0-100 friction score
};

export type KpiTrend = {
  month: string;
  containment: number;
  fcr: number;
  costToServe: number;
};

export type BottleneckFactor = {
  key: string;
  label: string;
  base: number; // base friction contribution 0-100
  description: string;
};

export type VoiceContainData = {
  funnel: FunnelStage[];
  kpis: {
    containment: { value: number; delta: number; target: number; trend: KpiTrend[] };
    fcr: { value: number; delta: number; target: number; trend: KpiTrend[] };
    costToServe: { value: number; delta: number; target: number; trend: KpiTrend[] };
  };
  bottlenecks: BottleneckFactor[];
};

export const DATA: VoiceContainData = {
  funnel: [
    {
      id: 'ivr',
      label: 'IVR Entry',
      icon: 'PhoneCall',
      entered: 18400,
      contained: 4230,
      escalated: 14170,
      avgHandleSec: 42,
      costPerContact: 0.18,
      friction: 38,
    },
    {
      id: 'self-serve',
      label: 'Self-Serve Bot',
      icon: 'Bot',
      entered: 14170,
      contained: 6800,
      escalated: 7370,
      avgHandleSec: 118,
      costPerContact: 0.42,
      friction: 52,
    },
    {
      id: 'agent',
      label: 'Live Agent',
      icon: 'Headset',
      entered: 7370,
      contained: 4920,
      escalated: 2450,
      avgHandleSec: 462,
      costPerContact: 6.4,
      friction: 64,
    },
    {
      id: 'specialist',
      label: 'Specialist',
      icon: 'UserCog',
      entered: 2450,
      contained: 1610,
      escalated: 840,
      avgHandleSec: 924,
      costPerContact: 14.2,
      friction: 71,
    },
    {
      id: 'escalation',
      label: 'Executive Escalation',
      icon: 'AlertTriangle',
      entered: 840,
      contained: 580,
      escalated: 260,
      avgHandleSec: 1840,
      costPerContact: 38.5,
      friction: 88,
    },
  ],
  kpis: {
    containment: {
      value: 78.4,
      delta: 3.2,
      target: 82,
      trend: [
        { month: 'May', containment: 71.2, fcr: 62.1, costToServe: 4.8 },
        { month: 'Jun', containment: 73.5, fcr: 64.4, costToServe: 4.6 },
        { month: 'Jul', containment: 74.8, fcr: 65.8, costToServe: 4.4 },
        { month: 'Aug', containment: 76.1, fcr: 67.2, costToServe: 4.3 },
        { month: 'Sep', containment: 77.0, fcr: 68.5, costToServe: 4.1 },
        { month: 'Oct', containment: 78.4, fcr: 69.8, costToServe: 3.9 },
      ],
    },
    fcr: {
      value: 69.8,
      delta: 1.4,
      target: 75,
      trend: [
        { month: 'May', containment: 71.2, fcr: 62.1, costToServe: 4.8 },
        { month: 'Jun', containment: 73.5, fcr: 64.4, costToServe: 4.6 },
        { month: 'Jul', containment: 74.8, fcr: 65.8, costToServe: 4.4 },
        { month: 'Aug', containment: 76.1, fcr: 67.2, costToServe: 4.3 },
        { month: 'Sep', containment: 77.0, fcr: 68.5, costToServe: 4.1 },
        { month: 'Oct', containment: 78.4, fcr: 69.8, costToServe: 3.9 },
      ],
    },
    costToServe: {
      value: 3.92,
      delta: -0.18,
      target: 3.5,
      trend: [
        { month: 'May', containment: 71.2, fcr: 62.1, costToServe: 4.8 },
        { month: 'Jun', containment: 73.5, fcr: 64.4, costToServe: 4.6 },
        { month: 'Jul', containment: 74.8, fcr: 65.8, costToServe: 4.4 },
        { month: 'Aug', containment: 76.1, fcr: 67.2, costToServe: 4.3 },
        { month: 'Sep', containment: 77.0, fcr: 68.5, costToServe: 4.1 },
        { month: 'Oct', containment: 78.4, fcr: 69.8, costToServe: 3.9 },
      ],
    },
  },
  bottlenecks: [
    {
      key: 'intent',
      label: 'Intent Misroute Rate',
      base: 28,
      description: 'Share of contacts whose stated intent does not match the routing category.',
    },
    {
      key: 'silence',
      label: 'Bot Silence / Dead-End',
      base: 22,
      description: 'Cases where the bot returns no actionable option before timeout.',
    },
    {
      key: 'auth',
      label: 'Authentication Friction',
      base: 18,
      description: 'Extra handle time from repeated identity verification steps.',
    },
    {
      key: 'transfer',
      label: 'Cold Transfer Loops',
      base: 16,
      description: 'Contacts bounced between queues without context carry-over.',
    },
    {
      key: 'knowledge',
      label: 'Knowledge Gap',
      base: 15,
      description: 'Agent lacks documented procedure and must research live.',
    },
    {
      key: 'followup',
      label: 'Callback Follow-up Delay',
      base: 11,
      description: 'Promised callback window missed, triggering repeat contact.',
    },
  ],
};
