export interface StatMetric {
  value: string;
  numericValue: number;
  suffix: string;
  label: string;
  sublabel: string;
  icon: string;
}

export const statsData: StatMetric[] = [
  {
    value: '28+',
    numericValue: 28,
    suffix: 'MWp',
    label: 'Installed Capacity',
    sublabel: 'Utility, Commercial & Residential solar projects executed',
    icon: 'Zap'
  },
  {
    value: '99.4%',
    numericValue: 99.4,
    suffix: '%',
    label: 'Plant Uptime SLA',
    sublabel: 'Verified telemetry across 140+ active installations',
    icon: 'Activity'
  },
  {
    value: '34,200',
    numericValue: 34200,
    suffix: 'Tons',
    label: 'CO₂ Offset',
    sublabel: 'Cumulative environmental carbon reduction delivered',
    icon: 'Leaf'
  },
  {
    value: '3.2',
    numericValue: 3.2,
    suffix: 'Years',
    label: 'Avg. ROI Payback',
    sublabel: 'Rapid return on investment for commercial & industrial clients',
    icon: 'TrendingUp'
  }
];

export const clientLogos = [
  { name: 'Apex Infrastructure', logoText: 'APEX INFRA' },
  { name: 'Vizag Heavy Engg', logoText: 'VIZAG STEEL' },
  { name: 'Prism Pharma', logoText: 'PRISM PHARMA' },
  { name: 'TransEast Logistics', logoText: 'TRANSEAST' },
  { name: 'GreenSpace Towers', logoText: 'GREENSPACE' },
  { name: 'Vanguard Mills', logoText: 'VANGUARD' }
];
