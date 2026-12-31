export type GalleryCategory =
  | 'All'
  | 'Professional Photographs'
  | 'Manufacturing Operations'
  | 'Industrial Automation'
  | 'Leadership Activities'
  | 'International Experience'
  | 'Certifications'
  | 'AI and Machine Learning Projects';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  src: string;
  alt: string;
  imageType: 'Personal Portrait' | 'Verified Certificate' | 'Illustrative Industry Visual';
}

export const galleryCategories: GalleryCategory[] = [
  'All',
  'Professional Photographs',
  'Manufacturing Operations',
  'Industrial Automation',
  'Leadership Activities',
  'International Experience',
  'Certifications',
  'AI and Machine Learning Projects',
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'portrait-main',
    title: 'N. Lokesh — Executive Portrait',
    caption: 'Senior Production Planning & Control (PPC) & Manufacturing Leader.',
    category: 'Professional Photographs',
    src: '/portfolio/images/profile/lokesh-profile.webp?v=3',
    alt: 'Executive corporate portrait of N. Lokesh',
    imageType: 'Personal Portrait',
  },
  {
    id: 'hero-automotive',
    title: 'Modern Automotive Assembly Facility',
    caption:
      'Illustrative visual representing high-volume robotic automotive manufacturing environments.',
    category: 'Manufacturing Operations',
    src: '/portfolio/images/hero/automotive-manufacturing.webp',
    alt: 'Illustrative modern automotive assembly plant with robotic arms',
    imageType: 'Illustrative Industry Visual',
  },
  {
    id: 'stamping-press',
    title: 'High-Tonnage Stamping & Press Shop',
    caption:
      'Illustrative visual representing automotive stamping press operations (80T to 5400T class).',
    category: 'Manufacturing Operations',
    src: '/portfolio/images/experience/renault-nissan.webp',
    alt: 'Illustrative automotive stamping press line',
    imageType: 'Illustrative Industry Visual',
  },
  {
    id: 'agv-automation',
    title: 'AGV Internal Logistics System',
    caption:
      'Illustrative visual representing Automated Guided Vehicle bumper assembly kitting flows.',
    category: 'Industrial Automation',
    src: '/portfolio/images/achievements/industrial-automation.webp',
    alt: 'Illustrative Automated Guided Vehicle moving assembly kits',
    imageType: 'Illustrative Industry Visual',
  },
  {
    id: 'industry-4-floor',
    title: 'Industry 4.0 Smart Factory Floor',
    caption:
      'Illustrative visual representing connected robotics, sensors, and digital production lines.',
    category: 'Industrial Automation',
    src: '/portfolio/images/expertise/industry-4.webp',
    alt: 'Illustrative Industry 4.0 smart factory interior',
    imageType: 'Illustrative Industry Visual',
  },
  {
    id: 'semiconductor-cleanroom',
    title: 'Semiconductor Cleanroom Operations',
    caption:
      'Illustrative visual representing international greenfield semiconductor manufacturing in Vietnam.',
    category: 'International Experience',
    src: '/portfolio/images/experience/texon-semiconductor.webp',
    alt: 'Illustrative semiconductor cleanroom environment',
    imageType: 'Illustrative Industry Visual',
  },
  {
    id: 'ops-boardroom',
    title: 'Manufacturing Governance & Operations Review',
    caption:
      'Illustrative visual representing SQCT and GenbaKanri leadership review environments.',
    category: 'Leadership Activities',
    src: '/portfolio/images/achievements/manufacturing-leadership.webp',
    alt: 'Illustrative executive operations boardroom overlooking manufacturing floor',
    imageType: 'Illustrative Industry Visual',
  },
  {
    id: 'predictive-maint',
    title: 'Predictive Maintenance Sensor Analytics',
    caption:
      'Illustrative visual representing machine operating data monitoring for predictive maintenance.',
    category: 'AI and Machine Learning Projects',
    src: '/portfolio/images/projects/predictive-maintenance.webp',
    alt: 'Illustrative CNC and robotic actuator with IoT sensor aesthetics',
    imageType: 'Illustrative Industry Visual',
  },
  {
    id: 'quality-vision',
    title: 'Automated Quality Inspection',
    caption:
      'Illustrative visual representing defect detection and manufacturing quality prediction workflows.',
    category: 'AI and Machine Learning Projects',
    src: '/portfolio/images/projects/manufacturing-quality.webp',
    alt: 'Illustrative automated optical quality inspection system',
    imageType: 'Illustrative Industry Visual',
  },
  {
    id: 'cert-iit-patna',
    title: 'Agentic AI & Multi-Agent Systems (IIT Patna)',
    caption: 'Vishlesan I-Hub Foundation, IIT Patna • 25 Jul 2026 – 01 Nov 2026 • ID: 204020785.',
    category: 'Certifications',
    src: '/portfolio/images/certifications/iit-patna-agentic-ai.webp',
    alt: 'Vishlesan I-Hub Foundation IIT Patna Completion Certificate',
    imageType: 'Verified Certificate',
  },
  {
    id: 'cert-cscs',
    title: 'Certified Supply Chain Specialist (CSCS)',
    caption: 'International Management Consultancy (IMC) • CPD UK • March 20, 2026.',
    category: 'Certifications',
    src: '/portfolio/images/certifications/cscs-imc.webp',
    alt: 'Certificate for Certified Supply Chain Specialist (CSCS)',
    imageType: 'Verified Certificate',
  },
  {
    id: 'cert-cscl-ifpsm',
    title: 'Certified Supply Chain Leader (IFPSM)',
    caption: 'IFPSM Accredited (PAS) via IMC • 2026.',
    category: 'Certifications',
    src: '/portfolio/images/certifications/cscl-ifpsm.webp',
    alt: 'IFPSM Certificate of Achievement — Certified Supply Chain Leader',
    imageType: 'Verified Certificate',
  },
  {
    id: 'cert-iso-9001',
    title: 'ISO 9001:2015 Lead Auditor (QMS)',
    caption: 'IMC • CPD UK • March 21, 2026 (30 Hours).',
    category: 'Certifications',
    src: '/portfolio/images/certifications/iso-9001-lead-auditor.webp',
    alt: 'ISO 9001:2015 Lead Auditor Certificate',
    imageType: 'Verified Certificate',
  },
  {
    id: 'cert-dscs',
    title: 'Digital Supply Chain Strategist (DSCS)',
    caption: 'IMC • CPD UK • June 20, 2026 (40 Hours).',
    category: 'Certifications',
    src: '/portfolio/images/certifications/digital-supply-chain-strategist.webp',
    alt: 'Digital Supply Chain Strategist Certificate',
    imageType: 'Verified Certificate',
  },
  {
    id: 'cert-pmp',
    title: 'PMP with Exam (Simplilearn ATP)',
    caption: 'Simplilearn Training Program Completion • May 1, 2025.',
    category: 'Certifications',
    src: '/portfolio/images/certifications/pmp-simplilearn.webp',
    alt: 'Simplilearn PMP with Exam Certificate of Achievement',
    imageType: 'Verified Certificate',
  },
  {
    id: 'cert-sap-s4hana',
    title: 'SAP S/4HANA – Production Planning',
    caption: 'SAP Partner / EME • JIMS Jaipur • October 7, 2024.',
    category: 'Certifications',
    src: '/portfolio/images/certifications/sap-s4hana-pp.webp',
    alt: 'SAP S/4HANA Production Planning Certificate',
    imageType: 'Verified Certificate',
  },
];
