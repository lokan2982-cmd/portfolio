export interface StatItem {
  id: string;
  target: number;
  suffix: string;
  label: string;
  description: string;
  iconKey: 'briefcase' | 'shield' | 'check' | 'gauge' | 'trending' | 'users' | 'rocket';
}

export const professionalStats: StatItem[] = [
  {
    id: 'experience',
    target: 19,
    suffix: '+',
    label: 'Years of Experience',
    description: 'Senior leadership across automotive and semiconductor manufacturing operations.',
    iconKey: 'briefcase',
  },
  {
    id: 'material-availability',
    target: 100,
    suffix: '%',
    label: 'Material Availability',
    description: 'Maintained via disciplined MRP, BOM, forecasting, and S&OP governance.',
    iconKey: 'shield',
  },
  {
    id: 'first-pass-quality',
    target: 99,
    suffix: '%+',
    label: 'First-Pass Quality',
    description: 'Sustained across injection moulding and bumper assembly production lines.',
    iconKey: 'check',
  },
  {
    id: 'oee',
    target: 85,
    suffix: '%',
    label: 'Overall Equipment Effectiveness',
    description: 'Elevated from 70% baseline through Lean, TPM, SMED, and VSM initiatives.',
    iconKey: 'gauge',
  },
  {
    id: 'ebit',
    target: 12,
    suffix: '%',
    label: 'First-Year EBIT Profitability',
    description: 'Delivered at a newly established greenfield manufacturing facility in Vietnam.',
    iconKey: 'trending',
  },
  {
    id: 'operators',
    target: 100,
    suffix: '+',
    label: 'Operators Trained & Mentored',
    description: 'Developed through structured workforce multi-skilling and coaching programs.',
    iconKey: 'users',
  },
  {
    id: 'npi',
    target: 12,
    suffix: '+',
    label: 'New Product Introductions',
    description: 'Executed with disciplined APQP governance and ramp-up material readiness.',
    iconKey: 'rocket',
  },
];

export interface AchievementCategory {
  id: string;
  title: string;
  subtitle: string;
  primaryMetric: string;
  secondaryMetric?: string;
  description: string;
  progressPercent?: number;
  accent: 'blue' | 'gold' | 'green';
  iconKey: 'gauge' | 'shield' | 'check' | 'truck' | 'trending' | 'cpu' | 'users';
}

export const achievementCategories: AchievementCategory[] = [
  {
    id: 'operational-excellence',
    title: 'Operational Excellence',
    subtitle: 'Press Shop & Stamping',
    primaryMetric: '70% → 85% OEE',
    secondaryMetric: '30% Faster Die Changeovers',
    description:
      'Improved Overall Equipment Effectiveness from 70% to 85% and reduced die changeover time by 30% via SMED, Lean, TPM, and VSM.',
    progressPercent: 85,
    accent: 'blue',
    iconKey: 'gauge',
  },
  {
    id: 'material-reliability',
    title: 'Material & Supply Reliability',
    subtitle: 'Global Supply Chains',
    primaryMetric: '100% Availability',
    secondaryMetric: 'Line Stoppages Prevented',
    description:
      'Maintained 100% material availability through digital inventory tracking, raw material reconciliation, MRP, BOM, and S&OP governance.',
    progressPercent: 100,
    accent: 'green',
    iconKey: 'shield',
  },
  {
    id: 'quality-excellence',
    title: 'Quality Excellence',
    subtitle: 'Moulding & Assembly',
    primaryMetric: '99%+ First-Pass',
    secondaryMetric: '30% Performance Gap Reduction',
    description:
      'Sustained 99%+ first-pass quality in injection moulding and bumper assembly while reducing operational performance gaps by 30% via GenbaKanri practices.',
    progressPercent: 99,
    accent: 'green',
    iconKey: 'check',
  },
  {
    id: 'logistics-automation',
    title: 'Internal Logistics Automation',
    subtitle: 'AGV Transformation',
    primaryMetric: '40% Less Movement',
    secondaryMetric: '25% Higher Kitting Efficiency',
    description:
      'Deployed an AGV-based bumper assembly system reducing operator movement by 40% and improving kitting efficiency by 25%.',
    progressPercent: 40,
    accent: 'gold',
    iconKey: 'truck',
  },
  {
    id: 'profitability',
    title: 'Business Profitability',
    subtitle: 'Greenfield Setup — Vietnam',
    primaryMetric: '12% Year-1 EBIT',
    secondaryMetric: 'Prototype to Mass Production',
    description:
      'Contributed to establishing a greenfield semiconductor manufacturing facility that achieved 12% first-year EBIT profitability.',
    progressPercent: 12,
    accent: 'gold',
    iconKey: 'trending',
  },
  {
    id: 'manufacturing-innovation',
    title: 'Manufacturing Innovation',
    subtitle: 'Industry 4.0 & NPI',
    primaryMetric: '25% Fewer Bottlenecks',
    secondaryMetric: '12+ NPI Programs',
    description:
      'Executed Industry 4.0 automation reducing operational bottlenecks by 25% and led 12+ New Product Introduction programs.',
    progressPercent: 25,
    accent: 'blue',
    iconKey: 'cpu',
  },
  {
    id: 'workforce-development',
    title: 'Workforce Development',
    subtitle: 'Global Leadership Recognition',
    primaryMetric: '100+ Operators',
    secondaryMetric: 'Press Ladies Line Initiative',
    description:
      'Trained and mentored 100+ operators through structured multi-skilling and launched the Press Ladies Line, recognized globally by Renault Nissan leadership.',
    accent: 'gold',
    iconKey: 'users',
  },
];

// Strictly verified before/after OEE comparison from resume
export const oeeComparisonData = [
  { stage: 'Baseline OEE', value: 70, fill: '#475569' },
  { stage: 'Transformed OEE', value: 85, fill: '#1ED1A1' },
];

// Strictly verified percentage impact metrics explicitly stated in the resume & updated LinkedIn profile
export const verifiedImpactData = [
  { metric: 'Operator Movement Cut', impact: 40, type: 'Reduction', color: '#1ED1A1' },
  { metric: 'Die Changeover Time Cut', impact: 30, type: 'Reduction', color: '#14B8A6' },
  { metric: 'Performance Gap Cut (GK)', impact: 30, type: 'Reduction', color: '#2DD4BF' },
  { metric: 'Kitting Efficiency Gain', impact: 25, type: 'Improvement', color: '#10B981' },
  { metric: 'Bottleneck Reduction', impact: 25, type: 'Reduction', color: '#34E2B6' },
  { metric: 'Mfg. Cost Reduction', impact: 15, type: 'Reduction', color: '#14B8A6' },
  { metric: 'OEE Point Gain (70→85%)', impact: 15, type: 'Improvement', color: '#1ED1A1' },
  { metric: 'Scrap Rate Decrease', impact: 12, type: 'Reduction', color: '#0D9488' },
  { metric: 'Year-1 EBIT Profitability', impact: 12, type: 'Profitability', color: '#2DD4BF' },
];

// Verified career span breakdown by organization (computed from documented employment dates)
export const careerTenureData = [
  { name: 'Renault Nissan India', years: 14.1, period: '2009–2023', fill: '#1ED1A1' },
  { name: 'Renault Group', years: 2.1, period: '2024–Present', fill: '#14B8A6' },
  { name: 'Caparo India', years: 2.0, period: '2007–2009', fill: '#0D9488' },
  { name: 'Texon Vietnam', years: 1.2, period: '2023–2024', fill: '#34E2B6' },
  { name: 'Ashok Leyland', years: 1.0, period: '2001–2002', fill: '#475569' },
];

// Verified competency breadth: exact count of listed capabilities per pillar in src/data/skills.ts
export const competencyBreadthData = [
  { domain: 'PPC & S&OP', count: 14, fullMark: 15 },
  { domain: 'Logistics & 5S', count: 14, fullMark: 15 },
  { domain: 'Systems & Auto', count: 13, fullMark: 15 },
  { domain: 'OpEx & Lead', count: 13, fullMark: 15 },
  { domain: 'Inventory / JIT', count: 12, fullMark: 15 },
  { domain: 'AI & Analytics', count: 9, fullMark: 15 },
];
