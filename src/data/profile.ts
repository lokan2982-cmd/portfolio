export interface ProfileData {
  name: string;
  fullName: string;
  initials: string;
  designation: string;
  introLabel: string;
  tagline: string;
  heroDescription: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  experienceYears: string;
  industries: string;
  linkedinUrl: string;
  githubUrl: string;
  resumePath: string;
  profileImage: string;
  aboutImage: string;
  heroBgImage: string;
  aboutParagraphs: string[];
  mission: string;
  focusAreas: string[];
  floatingCards: {
    value: string;
    label: string;
    sublabel: string;
  }[];
}

export const profile: ProfileData = {
  name: 'N. LOKESH',
  fullName: 'Natarajan Lokesh',
  initials: 'NL',
  designation: 'Senior Production Planning & Control (PPC) & Manufacturing Leader',
  introLabel: 'MANUFACTURING LEADERSHIP • INDUSTRY 4.0 • AI & ANALYTICS',
  tagline:
    'Transforming Manufacturing Through Operational Excellence, Intelligent Automation & Data-Driven Leadership.',
  heroDescription:
    'Results-driven manufacturing, supply chain and production planning leader with 19+ years of experience across the automotive and semiconductor industries. Combining strategic planning, operational excellence, digital transformation and intelligent automation to deliver measurable business results.',
  email: 'lokesh2982@yahoo.co.in',
  phone: '+91 9962032888',
  phoneHref: 'tel:+919962032888',
  location: 'Arakkonam, Tamil Nadu, India',
  experienceYears: '19+',
  industries: 'Automotive & Semiconductor Manufacturing',
  linkedinUrl: 'https://www.linkedin.com/in/natarajan-lokesh-2763b653',
  githubUrl: 'https://github.com/lokan2982-cmd',
  resumePath: '/portfolio/documents/N-Lokesh-Resume.pdf',
  profileImage: '/portfolio/images/profile/lokesh-profile.webp?v=3',
  aboutImage: '/portfolio/images/profile/lokesh-about.webp',
  heroBgImage: '/portfolio/images/hero/automotive-manufacturing.webp',
  aboutParagraphs: [
    'N. Lokesh is a results-driven Manufacturing, Supply Chain and Production Planning & Control leader with over 19 years of experience across automotive and semiconductor industries.',
    'His expertise includes end-to-end PPC, Sales and Operations Planning, Material Requirements Planning, Bill of Materials management, Kanban and Just-in-Time execution, finished goods inventory optimization, warehouse operations and on-time customer dispatch.',
    'He has a proven track record of maintaining 100% material availability, improving Overall Equipment Effectiveness from 70% to 85%, achieving 99%+ first-pass quality and establishing greenfield manufacturing operations delivering 12% first-year EBIT profitability.',
    'He combines disciplined shop-floor governance with Industry 4.0 technologies, automation and data analytics using Power BI, SQL, Python and Machine Learning.',
  ],
  mission:
    'To drive sustainable manufacturing excellence through strategic production planning, continuous improvement, intelligent automation and data-driven decision-making.',
  focusAreas: [
    'Manufacturing Leadership',
    'Supply Chain Excellence',
    'Operational Transformation',
    'Digital Manufacturing',
    'Workforce Development',
    'Artificial Intelligence and Analytics',
  ],
  floatingCards: [
    {
      value: '19+ Years',
      label: 'Manufacturing Leadership',
      sublabel: 'Automotive & Semiconductor',
    },
    {
      value: '100%',
      label: 'Material Availability',
      sublabel: 'Zero Line Stoppages',
    },
    {
      value: '99%+',
      label: 'First-Pass Quality',
      sublabel: 'Shop-Floor Governance',
    },
  ],
};
