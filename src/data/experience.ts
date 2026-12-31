export interface ExperienceItem {
  id: string;
  order: string;
  company: string;
  shortLabel: string;
  designation: string;
  period: string;
  location: string;
  isInternational?: boolean;
  industryTag: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
  responsibilities: string[];
  keyMetrics: { label: string; value: string }[];
}

export const experiences: ExperienceItem[] = [
  {
    id: 'renault-group',
    order: '01',
    company: 'RENAULT GROUP',
    shortLabel: 'Renault Group',
    designation: 'Senior Engineer – Production Planning & Control (PPC) & Operations',
    period: 'Nov 2024 – Present',
    location: 'Chennai, India',
    industryTag: 'Automotive Manufacturing',
    image: '/portfolio/images/experience/renault.webp',
    imageAlt: 'Illustrative automotive injection moulding and robotic bumper assembly production cell',
    summary:
      'Leading high-volume injection moulding and bumper assembly operations, driving Futuready Manufacturing Transformation, AGV internal logistics deployment, and GenbaKanri daily governance.',
    highlights: [
      'Sustained 99%+ first-pass quality across injection moulding and bumper assembly lines',
      'Deployed AGV-based bumper assembly system reducing operator movement by 40%',
      'Improved kitting efficiency by 25% through Lean internal logistics optimization',
      'Reduced operational performance gaps by 30% via GenbaKanri daily management',
    ],
    responsibilities: [
      'Lead injection moulding and bumper assembly operations across multiple production lines.',
      'Govern production schedules and material flow to sustain 99%+ first-pass quality.',
      'Drive Master Production Scheduling, monthly and daily production planning.',
      'Manage stock coverage and align line output with customer schedules.',
      'Prevent material shortages through disciplined production planning.',
      'Govern inventory management, raw material reconciliation and physical inventory audits.',
      'Ensure accurate physical vs. system stock.',
      'Manage digital dashboards supporting daily, weekly and monthly performance reviews.',
      'Monitor plan-vs-actual adherence, stock coverage and operational KPIs.',
      'Spearhead the Futuready Manufacturing Transformation Program.',
      'Strengthen Safety, Quality, Cost and Delivery governance.',
      'Deploy an AGV-based bumper assembly system.',
      'Reduce operator movement by 40% and improve kitting efficiency by 25%.',
      'Institutionalize GenbaKanri daily management practices, reducing operational performance gaps by 30%.',
    ],
    keyMetrics: [
      { label: 'First-Pass Quality', value: '99%+' },
      { label: 'Operator Movement', value: '-40%' },
      { label: 'Kitting Efficiency', value: '+25%' },
      { label: 'Performance Gap', value: '-30%' },
    ],
  },
  {
    id: 'texon-semiconductor',
    order: '02',
    company: 'TEXON SEMICONDUCTOR TECHNOLOGIES – VIETNAM',
    shortLabel: 'Texon Semiconductor',
    designation: 'Senior Process Control Engineer & PPC Manager',
    period: 'Aug 2023 – Oct 2024',
    location: 'Hanoi, Vietnam',
    isInternational: true,
    industryTag: 'Semiconductor Manufacturing',
    image: '/portfolio/images/experience/texon-semiconductor.webp',
    imageAlt: 'Illustrative ultra-clean semiconductor manufacturing cleanroom facility',
    summary:
      'International assignment in Vietnam directing end-to-end production control, greenfield plant ramp-up, and 12+ NPI launches with zero major quality escapes for global clients including Arista Networks and Lam Research.',
    highlights: [
      'Established greenfield manufacturing facility achieving 12% first-year EBIT profitability',
      'Maintained 100% material availability preventing production line stoppages',
      'Led 12+ New Product Introduction (NPI) programs achieving zero major quality escapes',
      'Reduced operational bottlenecks by 25% through Industry 4.0 automation',
    ],
    responsibilities: [
      'Directed end-to-end production control, MRP, BOM management, demand forecasting and S&OP.',
      'Supported global clients including Arista Networks and Lam Research.',
      'Managed mixed-mode MTS, MTO and ETO production environments.',
      'Aligned capacity and material readiness with customer order profiles.',
      'Developed digital dashboards for daily, monthly and yearly performance reviews.',
      'Improved visibility into production, inventory, delivery and operational KPIs.',
      'Led digital inventory tracking and raw material reconciliation.',
      'Maintained 100% material availability and prevented production line stoppages.',
      'Established a greenfield manufacturing facility from prototype development to mass production.',
      'Achieved 12% EBIT profitability in the first year.',
      'Led 12+ New Product Introduction programs with disciplined APQP execution.',
      'Drove Just-in-Time delivery, Kaizen and Six Sigma initiatives.',
      'Executed Industry 4.0 automation, reducing operational bottlenecks by 25%.',
    ],
    keyMetrics: [
      { label: 'Year-1 EBIT', value: '12%' },
      { label: 'Material Availability', value: '100%' },
      { label: 'NPI Programs', value: '12+' },
      { label: 'Bottlenecks Reduced', value: '-25%' },
    ],
  },
  {
    id: 'renault-nissan',
    order: '03',
    company: 'RENAULT NISSAN AUTOMOTIVE INDIA PVT. LTD.',
    shortLabel: 'Renault Nissan India',
    designation:
      'Junior Engineer to Senior Engineer – Production Planning & Control (PPC) & Manufacturing',
    period: 'Aug 2009 – Aug 2023',
    location: 'Chennai, Tamil Nadu, India',
    industryTag: 'Automotive Stamping & Press Shop',
    image: '/portfolio/images/experience/renault-nissan.webp',
    imageAlt: 'Illustrative heavy-tonnage automotive stamping press shop with robotic transfer arms',
    summary:
      '14-year tenure driving high-volume stamping operations (80T to 5400T Rotem & IHI XL presses, 800T coil lines), Kanban/JIT PPC systems, Lean/TPM/SMED transformation, and the globally recognized Press Ladies Line.',
    highlights: [
      'Improved Overall Equipment Effectiveness (OEE) from 70% to 85%',
      'Delivered 15% reduction in manufacturing costs and 12% decrease in scrap rates',
      'Reduced die changeover time by 30% using SMED techniques',
      'Conceptualized and launched the Press Ladies Line — globally recognized by leadership',
      'Trained and mentored 100+ operators through structured multi-skilling programs',
    ],
    responsibilities: [
      'Designed and implemented Kanban-based Production Planning & Control systems supporting JIT manufacturing.',
      'Managed high-volume stamping and press shop operations (80T to 5400T Rotem & IHI XL presses, 800T coil lines, robotic and tandem lines).',
      'Directed capacity planning, car sequencing, and PM volume forecasting for spare part availability and timely export readiness.',
      'Balanced machine capacity, die changeovers, and schedule adherence.',
      'Improved Overall Equipment Effectiveness from 70% to 85%.',
      'Championed Lean Manufacturing, Six Sigma, Kaizen, TPM, IMS, and Value Stream Mapping — achieving 15% cost reduction and 12% scrap reduction.',
      'Reduced die changeover time by 30% through SMED techniques.',
      'Optimized press and automation operations, mastering Robot Motion Curve and EOT crane operations.',
      'Reduced rejection and rework levels through quality circle initiatives, QC Story activities, and cross-functional problem-solving.',
      'Conceptualized and implemented the Press Ladies Line initiative, earning global recognition from Renault Nissan leadership.',
      'Trained and mentored 100+ operators through structured workforce development and multi-skilling.',
    ],
    keyMetrics: [
      { label: 'OEE Improvement', value: '70→85%' },
      { label: 'Mfg. Cost Cut', value: '-15%' },
      { label: 'Scrap Reduced', value: '-12%' },
      { label: 'Die Changeover', value: '-30%' },
    ],
  },
  {
    id: 'caparo-india',
    order: '04',
    company: 'CAPARO INDIA PVT. LTD.',
    shortLabel: 'Caparo India',
    designation: 'Line Leader',
    period: '2007 – 2009',
    location: 'Chennai, India',
    industryTag: 'Press Shop & Metal Stamping',
    image: '/portfolio/images/experience/caparo.webp',
    imageAlt: 'Illustrative sheet metal stamping press line with steel coil feeders',
    summary:
      'Supervised daily press shop production execution, safety governance, greenfield press line commissioning, and new product development trials.',
    highlights: [
      'Ensured daily adherence to press shop production schedules and safety standards',
      'Supported greenfield press line commissioning and NPD trial execution',
    ],
    responsibilities: [
      'Supervised daily press shop production activities and coordinated manpower allocation.',
      'Ensured adherence to production schedules and quality/safety standards.',
      'Supported customer delivery commitments.',
      'Supported greenfield press line commissioning and New Product Development trials.',
      'Implemented corrective actions maximizing production efficiency and smooth launch readiness.',
    ],
    keyMetrics: [
      { label: 'Role', value: 'Line Leader' },
      { label: 'Duration', value: '2007–2009' },
    ],
  },
  {
    id: 'ashok-leyland',
    order: '05',
    company: 'ASHOK LEYLAND LTD.',
    shortLabel: 'Ashok Leyland',
    designation: 'Trainee – Production (Chassis Line, Jig Setting & Maintenance)',
    period: 'Jul 2001 – 2002',
    location: 'Chennai, Tamil Nadu, India',
    industryTag: 'Commercial Vehicles & Chassis',
    image: '/portfolio/images/experience/ashok-leyland.webp?v=2',
    imageAlt: 'Illustrative heavy commercial vehicle truck chassis assembly line with fixtures and axles',
    summary:
      'Foundational shop-floor training in commercial vehicle chassis line production, jig setting, tooling preparation, preventive maintenance, and process monitoring.',
    highlights: [
      'Contributed to setup and maintenance of production equipment for optimal performance',
      'Supported preventive maintenance and process monitoring to ensure machine availability and quality',
    ],
    responsibilities: [
      'Assisted in chassis line production.',
      'Supported jig setting and tooling preparation.',
      'Performed routine and preventive equipment maintenance.',
      'Supported process monitoring to ensure machine availability and product quality.',
    ],
    keyMetrics: [
      { label: 'Role', value: 'Trainee' },
      { label: 'Duration', value: '2001–2002' },
    ],
  },
];
