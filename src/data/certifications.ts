export interface CertificationItem {
  id: string;
  title: string;
  organization: string;
  year: string;
  issueDate?: string;
  credentialId?: string;
  status: 'verified' | 'pending';
  verificationNote?: string;
  certificateFile?: string;
  category:
    | 'Supply Chain'
    | 'Enterprise Systems'
    | 'Quality Management'
    | 'Project Management'
    | 'Lean & Kanban'
    | 'Artificial Intelligence';
}

export const certifications: CertificationItem[] = [
  {
    id: 'agentic-ai',
    title: 'Professional Certificate Program in Agentic AI & Multi-Agent Systems',
    organization: 'Vishlesan I-Hub Foundation, IIT Patna',
    year: '2026',
    issueDate: '25 Jul 2026 – 01 Nov 2026',
    credentialId: 'Certificate ID: 204020785',
    status: 'verified',
    certificateFile: '/portfolio/images/certifications/iit-patna-agentic-ai.webp',
    category: 'Artificial Intelligence',
  },
  {
    id: 'dscs-imc',
    title: 'Digital Supply Chain Strategist (DSCS)',
    organization: 'International Management Consultancy (IMC) • CPD UK',
    year: '2026',
    issueDate: 'June 20, 2026',
    credentialId: 'C-2026-59568 | CPD Licence: 69996 (40 Hours)',
    status: 'verified',
    certificateFile: '/portfolio/images/certifications/digital-supply-chain-strategist.webp',
    category: 'Supply Chain',
  },
  {
    id: 'cscl-ifpsm',
    title: 'Certified Supply Chain Leader — IFPSM Accredited (PAS)',
    organization: 'IFPSM via International Management Consultancy (IMC)',
    year: '2026',
    issueDate: '2026',
    status: 'verified',
    certificateFile: '/portfolio/images/certifications/cscl-ifpsm.webp',
    category: 'Supply Chain',
  },
  {
    id: 'cscl-imc',
    title: 'Certified Supply Chain Leader (CSCL)',
    organization: 'International Management Consultancy (IMC) • CPD UK',
    year: '2026',
    issueDate: 'April 11, 2026',
    credentialId: 'C-2026-56762 | CPD Licence: 53987',
    status: 'verified',
    certificateFile: '/portfolio/images/certifications/cscl-imc.webp',
    category: 'Supply Chain',
  },
  {
    id: 'iso-9001',
    title: 'ISO 9001:2015 Lead Auditor Training Course (QMS)',
    organization: 'International Management Consultancy (IMC) • CPD UK',
    year: '2026',
    issueDate: 'March 21, 2026',
    credentialId: 'C-2026-56080 | CPD Licence: A038236 (30 Hours)',
    status: 'verified',
    certificateFile: '/portfolio/images/certifications/iso-9001-lead-auditor.webp',
    category: 'Quality Management',
  },
  {
    id: 'cscs-imc',
    title: 'Certified Supply Chain Specialist (CSCS)',
    organization: 'International Management Consultancy (IMC) • CPD UK',
    year: '2026',
    issueDate: 'March 20, 2026',
    credentialId: 'C-2026-56079 | CPD Licence: 52667',
    status: 'verified',
    certificateFile: '/portfolio/images/certifications/cscs-imc.webp',
    category: 'Supply Chain',
  },
  {
    id: 'pmp',
    title: 'PMP with Exam (Training Program)',
    organization: 'Simplilearn (PMI Authorized Training Partner)',
    year: '2025',
    issueDate: 'May 1, 2025',
    credentialId: 'Certificate Code: 8283125',
    status: 'verified',
    verificationNote:
      'Completion certificate issued by Simplilearn (PMI ATP) for completing the "PMP with Exam" training program ("Test passed"). Does not represent a PMI-issued PMP license.',
    certificateFile: '/portfolio/images/certifications/pmp-simplilearn.webp',
    category: 'Project Management',
  },
  {
    id: 'sap-s4hana-pp',
    title: 'SAP S/4HANA – Production Planning and Manufacturing',
    organization: 'SAP Partner / EME • JIMS Jaipur',
    year: '2024',
    issueDate: 'October 7, 2024',
    status: 'verified',
    certificateFile: '/portfolio/images/certifications/sap-s4hana-pp.webp',
    category: 'Enterprise Systems',
  },
  {
    id: 'sap-pp-kodak',
    title: 'SAP PP Training Course',
    organization: 'Kodak Consulting',
    year: '2024',
    issueDate: 'August 22, 2024',
    credentialId: '1259-IND-4991',
    status: 'verified',
    certificateFile: '/portfolio/images/certifications/sap-pp-kodak.webp',
    category: 'Enterprise Systems',
  },
  {
    id: 'iks-kanban',
    title: 'Integrated Kanban System (IKS) & E-Workshop',
    organization: 'Manufactus Manufacturing Solutions',
    year: '2024',
    issueDate: 'August 16, 2024',
    status: 'verified',
    certificateFile: '/portfolio/images/certifications/iks-kanban-manufactus.webp',
    category: 'Lean & Kanban',
  },
  {
    id: 'sap-pp',
    title: 'SAP PP Power User Program',
    organization: 'Henry Harvin Education',
    year: '2022',
    issueDate: 'October 16, 2022',
    credentialId: '9766/IND/1572',
    status: 'verified',
    certificateFile: '/portfolio/images/certifications/sap-pp-henry-harvin.webp',
    category: 'Enterprise Systems',
  },
];
