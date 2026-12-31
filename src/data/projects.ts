export interface AIProject {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  image: string;
  imageAlt: string;
  summary: string;
  description: string;
  objectives: string[];
  skills: string[];
  industrialContext: string;
  githubUrl?: string;
}

export const aiProjects: AIProject[] = [
  {
    id: 'predictive-maintenance',
    slug: 'predictive-maintenance-ml',
    number: 'PROJECT 01',
    title: 'Predictive Maintenance Using Machine Learning',
    shortTitle: 'Predictive Maintenance (ML)',
    category: 'Industrial AI & Reliability',
    image: '/portfolio/images/projects/predictive-maintenance.webp',
    imageAlt: 'Illustrative close-up of industrial robotic actuator and spindle with sensor diagnostics aesthetic',
    summary:
      'Analyzed machine operating data to identify potential equipment failures and developed a machine learning model to predict maintenance requirements.',
    description:
      'Analyzed machine operating data to identify potential equipment failures and developed a machine learning model to predict maintenance requirements. Evaluated model performance using appropriate evaluation metrics.',
    objectives: [
      'Identify potential equipment failures.',
      'Analyze machine operating patterns.',
      'Predict maintenance requirements.',
      'Support data-driven maintenance decisions.',
    ],
    skills: ['Machine Learning', 'Data Analysis', 'Predictive Maintenance'],
    industrialContext:
      'Aligned with real-world shop-floor reliability goals in high-volume automotive and semiconductor manufacturing, where proactive maintenance planning supports higher equipment availability and reduced unplanned downtime.',
  },
  {
    id: 'manufacturing-quality',
    slug: 'manufacturing-quality-prediction',
    number: 'PROJECT 02',
    title: 'Manufacturing Quality Prediction',
    shortTitle: 'Quality Prediction (ML)',
    category: 'Manufacturing Quality Analytics',
    image: '/portfolio/images/projects/manufacturing-quality.webp',
    imageAlt: 'Illustrative automated optical quality inspection station scanning automotive components',
    summary:
      'Analyzed production data to identify quality-related patterns and developed a machine learning model to predict product defects and key quality drivers.',
    description:
      'Analyzed production data to identify quality-related patterns and developed a machine learning model to predict product defects. Identified important factors influencing manufacturing quality.',
    objectives: [
      'Analyze manufacturing quality data.',
      'Identify quality-related patterns.',
      'Predict product defects.',
      'Identify factors influencing product quality.',
    ],
    skills: ['Machine Learning', 'Data Analysis', 'Manufacturing Quality Analytics'],
    industrialContext:
      'Connects directly to high-precision production environments where sustaining 99%+ first-pass quality depends on early detection of process variation and key contributing factors.',
  },
];

export interface CaseStudy {
  id: string;
  slug: string;
  number: string;
  title: string;
  organization: string;
  period: string;
  category: string;
  image: string;
  imageAlt: string;
  overview: string;
  challenge: string;
  approach: string[];
  impacts: { value: string; label: string }[];
  tags: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'agv-bumper-assembly',
    slug: 'agv-bumper-assembly',
    number: 'CASE STUDY 01',
    title: 'AGV-Based Bumper Assembly',
    organization: 'Renault Group',
    period: '2024 – Present',
    category: 'Internal Logistics Automation',
    image: '/portfolio/images/achievements/industrial-automation.webp',
    imageAlt: 'Illustrative Automated Guided Vehicle transporting automotive bumper assembly kits',
    overview:
      'Transformed internal material flow and kitting operations in bumper assembly through Lean principles and Automated Guided Vehicle (AGV) deployment.',
    challenge:
      'Manual material movement and kitting workflows across multi-line bumper assembly created unnecessary operator travel and limited internal logistics efficiency.',
    approach: [
      'Applied Lean and internal logistics optimization to redesign material flow.',
      'Deployed an AGV-based bumper assembly system synchronized with line schedules.',
      'Aligned kitting workflows and production schedules with daily SQCT governance.',
      'Monitored plan-vs-actual adherence and operational KPIs through digital dashboards.',
    ],
    impacts: [
      { value: '40%', label: 'Reduction in Operator Movement' },
      { value: '25%', label: 'Improvement in Kitting Efficiency' },
    ],
    tags: ['AGV Systems', 'Internal Logistics', 'Lean Manufacturing', 'Kitting Optimization'],
  },
  {
    id: 'greenfield-facility',
    slug: 'greenfield-manufacturing-facility',
    number: 'CASE STUDY 02',
    title: 'Greenfield Manufacturing Facility',
    organization: 'Texon Semiconductor Technologies – Vietnam',
    period: '2023 – 2024',
    category: 'International Greenfield Setup',
    image: '/portfolio/images/experience/texon-semiconductor.webp',
    imageAlt: 'Illustrative semiconductor manufacturing cleanroom environment',
    overview:
      'Contributed to establishing an international greenfield semiconductor manufacturing facility from prototype development through mass production, supporting global clients including Arista Networks and Lam Research.',
    challenge:
      'Scaling a new manufacturing facility while managing mixed-mode MTS, MTO, and ETO customer profiles required disciplined material readiness, NPI execution, and zero line stoppages.',
    approach: [
      'Directed end-to-end production control, MRP, BOM management, demand forecasting, and S&OP.',
      'Implemented digital inventory tracking and raw material reconciliation to sustain material availability.',
      'Led 12+ New Product Introduction (NPI) programs with disciplined APQP execution.',
      'Executed Industry 4.0 automation alongside JIT, Kaizen, and Six Sigma initiatives.',
    ],
    impacts: [
      { value: '12%', label: 'First-Year EBIT Profitability' },
      { value: '100%', label: 'Material Availability' },
      { value: '12+', label: 'NPI Programs Led' },
      { value: '25%', label: 'Reduction in Bottlenecks' },
    ],
    tags: ['Greenfield Setup', 'International Operations', 'APQP / NPI', 'Industry 4.0'],
  },
  {
    id: 'operational-excellence',
    slug: 'operational-excellence-transformation',
    number: 'CASE STUDY 03',
    title: 'Operational Excellence Transformation',
    organization: 'Renault Nissan Automotive India Pvt. Ltd.',
    period: '2009 – 2023',
    category: 'Lean, TPM & SMED',
    image: '/portfolio/images/experience/renault-nissan.webp',
    imageAlt: 'Illustrative high-volume automotive stamping press shop',
    overview:
      'Drove sustained shop-floor transformation across high-volume automotive stamping and press shop operations spanning 80T to 5400T presses, robotic lines, and tandem lines.',
    challenge:
      'High-tonnage press shops required improved equipment effectiveness, faster die changeovers, and disciplined alignment between customer pull and machine capacity.',
    approach: [
      'Designed and implemented a Kanban-based PPC system supporting Just-in-Time manufacturing.',
      'Applied Lean Manufacturing, Total Productive Maintenance (TPM), and Value Stream Mapping (VSM).',
      'Deployed SMED techniques to streamline die changeovers and increase scheduling flexibility.',
      'Balanced machine capacity, die changeovers, and schedule adherence across stamping lines.',
    ],
    impacts: [
      { value: '70% → 85%', label: 'OEE Improvement' },
      { value: '30%', label: 'Die Changeover Time Reduction' },
    ],
    tags: ['Lean Manufacturing', 'TPM', 'SMED', 'Value Stream Mapping'],
  },
  {
    id: 'press-ladies-line',
    slug: 'press-ladies-line-initiative',
    number: 'CASE STUDY 04',
    title: 'Workforce Innovation — Press Ladies Line',
    organization: 'Renault Nissan Automotive India Pvt. Ltd.',
    period: '2009 – 2023',
    category: 'Workforce Innovation & Inclusion',
    image: '/portfolio/images/achievements/manufacturing-leadership.webp',
    imageAlt: 'Illustrative modern executive operations room overlooking manufacturing floor',
    overview:
      'Conceptualized and implemented the Press Ladies Line initiative in high-volume automotive stamping operations, paired with structured workforce development and multi-skilling.',
    challenge:
      'Building a skilled, adaptable, and high-performing press shop workforce capable of meeting demanding automotive safety, quality, and schedule expectations.',
    approach: [
      'Conceptualized and launched the Press Ladies Line initiative in the Indian automotive press shop environment.',
      'Established structured operator training, onboarding, and multi-skilling programs.',
      'Mentored cross-functional teams to sustain standardized work and shop-floor discipline.',
    ],
    impacts: [
      { value: '100+', label: 'Operators Trained & Mentored' },
      { value: 'Global', label: 'Leadership Recognition' },
    ],
    tags: ['Workforce Development', 'Multi-Skilling', 'Press Ladies Line', 'Leadership'],
  },
];
