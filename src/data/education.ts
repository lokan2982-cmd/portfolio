export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  level: string;
}

export const educationList: EducationItem[] = [
  {
    id: 'btech',
    degree: 'B.Tech – Mechanical Engineering',
    institution: 'Indian Institute of Industry Interaction Education and Research',
    period: '2018 – 2021',
    level: 'Bachelor of Technology',
  },
  {
    id: 'diploma',
    degree: 'Diploma – Mechanical Engineering',
    institution: 'J.R.N. Rajasthan Vidyapeeth (Deemed University)',
    period: '2008 – 2010',
    level: 'Diploma',
  },
  {
    id: 'iti',
    degree: 'ITI – Mechanical Fitter',
    institution: 'Government Industrial Training Institute',
    period: '1998 – 2000',
    level: 'Industrial Training',
  },
];

export const professionalDevelopment = {
  title: 'Artificial Intelligence and Machine Learning',
  institution: 'TECH SPARK ACADEMY',
  duration: '2026 – Present',
  status: 'Currently Pursuing',
  image: '/portfolio/images/expertise/artificial-intelligence.webp',
  imageAlt: 'Illustrative industrial AI and analytics workstation',
  description:
    'Expanding professional capabilities in Artificial Intelligence and Machine Learning to complement extensive manufacturing and production planning experience.',
  focusPoints: [
    'Bridging 19+ years of shop-floor manufacturing domain knowledge with data science',
    'Building predictive maintenance and quality analytics capability',
    'Supporting Industry 4.0 transformation and intelligent production optimization',
  ],
};
