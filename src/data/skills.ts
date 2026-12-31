export interface CompetencyItem {
  id: string;
  title: string;
  shortDesc: string;
  image: string;
  imageAlt: string;
  iconKey: 'calendar' | 'boxes' | 'truck' | 'cpu' | 'award' | 'brain';
  items: string[];
}

export const competencies: CompetencyItem[] = [
  {
    id: 'ppc',
    title: 'Production Planning & Control',
    shortDesc:
      'End-to-end scheduling, capacity planning, S&OP, MRP, and disciplined plan-vs-actual governance across MTS, MTO, and ETO environments.',
    image: '/portfolio/images/expertise/production-planning.webp',
    imageAlt: 'Illustrative industrial production control room with digital scheduling displays',
    iconKey: 'calendar',
    items: [
      'Master Production Scheduling (MPS)',
      'Monthly and Daily Production Planning',
      'Capacity Planning',
      'Sales and Operations Planning (S&OP)',
      'Demand Forecasting',
      'Material Requirements Planning (MRP)',
      'Bill of Materials Management',
      'Make-to-Stock Planning',
      'Make-to-Order Planning',
      'Engineer-to-Order Planning',
      'Stock Coverage Management',
      'Plan vs. Actual Governance',
      'Schedule Adherence',
      'Daily Customer Coverage Reporting',
    ],
  },
  {
    id: 'inventory',
    title: 'Inventory & Material Control',
    shortDesc:
      'Precision FG and RM inventory optimization, reconciliation audits, Kanban/JIT pull execution, and proactive shortage prevention.',
    image: '/portfolio/images/expertise/inventory-management.webp',
    imageAlt: 'Illustrative high-bay automated industrial warehouse with precision steel racking',
    iconKey: 'boxes',
    items: [
      'Finished Goods Inventory Management',
      'Raw Material Inventory Management',
      'Digital Inventory Tracking',
      'Raw Material Reconciliation',
      'Physical Inventory Taking Audits',
      'Safety Stock Balancing',
      'Physical vs. System Stock Verification',
      'FIFO Enforcement',
      'Shortage Prevention',
      'Kanban',
      'Just-in-Time Manufacturing',
      'Excess and Obsolete Inventory Control',
    ],
  },
  {
    id: 'warehouse',
    title: 'Warehouse, Dispatch & Logistics',
    shortDesc:
      'Streamlined warehouse operations, 5S layout optimization, dispatch coordination, ASN/Auto-ASN, and safety-compliant material handling.',
    image: '/portfolio/images/expertise/warehouse-logistics.webp',
    imageAlt: 'Illustrative modern automotive logistics and dispatch hall with 5S markings',
    iconKey: 'truck',
    items: [
      'End-to-End Warehouse Operations',
      'Warehouse Layout Optimization',
      '5S Implementation',
      'Dispatch Planning',
      'Vehicle Arrangement',
      'Transit Tracking',
      'Aftersales Packing and Dispatch',
      'Invoice Management',
      'ASN and Auto-ASN',
      'E-Way Bill Compliance',
      'GRN Verification',
      'Freight and Supplier Bill Clearance',
      'Material Handling Equipment',
      'Safety Management',
    ],
  },
  {
    id: 'systems',
    title: 'Systems, Tools & Automation',
    shortDesc:
      'Integrating SAP PP, shop-floor scanners, dynamic KPI dashboards, Industry 4.0 workflows, and AGV automation for real-time visibility.',
    image: '/portfolio/images/expertise/industry-4.webp',
    imageAlt: 'Illustrative Industry 4.0 smart factory with articulated robotic arms and sensors',
    iconKey: 'cpu',
    items: [
      'SAP PP',
      'Dynamic Manufacturing Dashboards',
      'Daily, Weekly, Monthly and Yearly Reporting',
      'GMES Scanner',
      'ESS Matrix Scanner',
      'Zing Track',
      'Google Maps Fleet Tracking',
      'Power BI',
      'SQL',
      'Python',
      'Power Automate',
      'Industry 4.0',
      'AGV Systems',
    ],
  },
  {
    id: 'operational-excellence',
    title: 'Operational Excellence & Leadership',
    shortDesc:
      'Lean, TPM, Six Sigma, SMED, and GenbaKanri governance paired with APQP/NPI execution and structured workforce multi-skilling.',
    image: '/portfolio/images/expertise/operational-excellence.webp',
    imageAlt: 'Illustrative spotless lean manufacturing automotive production line',
    iconKey: 'award',
    items: [
      'Lean Manufacturing',
      'Total Productive Maintenance',
      'Six Sigma',
      'Kaizen',
      'Value Stream Mapping',
      'SMED',
      'SQCT Governance',
      'GenbaKanri Governance',
      'APQP',
      'New Product Introduction',
      'Hiring and Training',
      'Workforce Multi-Skilling',
      'Cross-Functional Stakeholder Management',
    ],
  },
  {
    id: 'ai-analytics',
    title: 'Artificial Intelligence & Manufacturing Analytics',
    shortDesc:
      'Applying data analytics and machine learning to predict maintenance needs, identify quality patterns, and optimize production outcomes.',
    image: '/portfolio/images/expertise/artificial-intelligence.webp',
    imageAlt: 'Illustrative industrial data analytics workstation displaying sensor diagnostics',
    iconKey: 'brain',
    items: [
      'Artificial Intelligence',
      'Machine Learning',
      'Predictive Maintenance',
      'Manufacturing Quality Prediction',
      'Production Optimization',
      'Data Analysis',
      'Data Visualization',
      'Manufacturing Analytics',
      'Intelligent Automation',
    ],
  },
];

export interface SkillCategory {
  id: string;
  category: string;
  iconKey:
    | 'code'
    | 'brain'
    | 'chart'
    | 'library'
    | 'database'
    | 'dashboard'
    | 'tool'
    | 'building'
    | 'factory';
  skills: string[];
}

export const technicalSkills: SkillCategory[] = [
  {
    id: 'programming',
    category: 'Programming',
    iconKey: 'code',
    skills: ['Python'],
  },
  {
    id: 'ai',
    category: 'Artificial Intelligence',
    iconKey: 'brain',
    skills: ['Artificial Intelligence', 'Machine Learning'],
  },
  {
    id: 'data-analytics',
    category: 'Data Analytics',
    iconKey: 'chart',
    skills: ['Data Analysis', 'Data Cleaning', 'Data Visualization'],
  },
  {
    id: 'python-libs',
    category: 'Python Libraries',
    iconKey: 'library',
    skills: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn'],
  },
  {
    id: 'database',
    category: 'Database',
    iconKey: 'database',
    skills: ['SQL'],
  },
  {
    id: 'bi',
    category: 'Business Intelligence',
    iconKey: 'dashboard',
    skills: ['Power BI'],
  },
  {
    id: 'dev-tools',
    category: 'Development Tools',
    iconKey: 'tool',
    skills: ['Jupyter Notebook', 'Git', 'GitHub'],
  },
  {
    id: 'enterprise',
    category: 'Enterprise Systems',
    iconKey: 'building',
    skills: ['SAP PP', 'Power Automate'],
  },
  {
    id: 'domain',
    category: 'Domain Knowledge',
    iconKey: 'factory',
    skills: [
      'Manufacturing Analytics',
      'Industry 4.0',
      'Production Optimization',
      'Predictive Maintenance',
      'Quality Analysis',
      'APQP / PPAP / FMEA',
    ],
  },
];

export const linkedinTopSkills: string[] = [
  'Production Administration',
  'Engineering Management',
  'Production Management',
];
