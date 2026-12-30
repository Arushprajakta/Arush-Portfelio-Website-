import {
  CapabilityHighlight,
  EducationItem,
  ExperienceItem,
  FilterOption,
  HighlightItem,
  MetricItem,
  ProjectItem,
  SkillGroup,
  SocialLink,
} from '../models/portfolio.model';

export const CONTACT_INFO = {
  fullName: 'Arush Vijaykant Nyayadhish',
  initials: 'AN',
  email: 'mrarushnyayadhish@gmail.com',
  primaryPhoneDisplay: '+91 77219 59316',
  primaryPhoneHref: 'tel:+917721959316',
  altPhoneDisplay: '+91 95116 56721',
  altPhoneHref: 'tel:+919511656721',
  whatsappNumber: '917721959316',
  location: 'Pune / Aurangabad, India',
  // Drop your photo in public/profile.jpg and set 'profile.jpg' below to display it automatically.
  photoUrl: '',
  // Drop your resume PDF in public/Arush-Nyayadhish-Resume.pdf and set the filename below.
  resumeUrl: '',
};

// Only links with non-empty URLs are rendered on the site (prevents broken/placeholder links).
export const SOCIAL_LINKS: SocialLink[] = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/Arushprajakta' },
  // Add your exact URLs below whenever ready:
  // { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/YOUR-HANDLE' },
  // { id: 'scholar', label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=YOUR-ID' },
  // { id: 'paper', label: 'PSPAC 2026 Paper', url: 'https://doi.org/YOUR-DOI' },
];

export const METRICS: MetricItem[] = [
  {
    value: 'M.Tech',
    label: 'VLSI & Embedded',
    sublabel: 'MIT-WPU · 7.31 CGPA',
    accentClass: 'bg-marigold-card',
  },
  {
    value: '2',
    label: 'Published Papers',
    sublabel: 'PSPAC (2026) & IRJET',
    accentClass: 'bg-lilac',
  },
  {
    value: '5',
    label: 'Roles & Internships',
    sublabel: 'Industry, Police & Lab',
    accentClass: 'bg-mint',
  },
  {
    value: '6',
    label: 'Featured Systems',
    sublabel: 'SCADA · Embedded · Research',
    accentClass: 'bg-peach',
  },
];

export const CAPABILITY_HIGHLIGHTS: CapabilityHighlight[] = [
  {
    id: 'industrial',
    label: 'Industrial SCADA & PLC',
    summary:
      'Commissioning industrial monitoring dashboards, Siemens S7 PLC workflows, power plant SCADA, and automated QC inspection pipelines.',
    items: [
      'Siemens S7-1500 & S7-1200 PLC',
      'SCADA Dashboards & Reporting',
      'Power Plant & Conveyor Monitoring',
      'Camera Vision Quality Control',
    ],
    bgClass: 'bg-mint',
  },
  {
    id: 'embedded',
    label: 'Embedded Hardware & PCB',
    summary:
      'End-to-end electronics engineering from schematic and PCB fabrication to assembly, multi-protocol integration, and field enclosures.',
    items: [
      'PCB Fabrication & Assembly',
      'Multi-Protocol Boards (Prolite TDN)',
      'E-Paper & RFID Access Gates',
      'Wiring, Testing & Enclosures',
    ],
    bgClass: 'bg-peach',
  },
  {
    id: 'academic',
    label: 'Firmware, IoT & Research',
    summary:
      'ARM Cortex-M4 flight control, sensor fusion, DMA/blackbox telemetry, safety-critical gas alerts, and peer-reviewed publications.',
    items: [
      'STM32F411 500-Hz PID Control',
      'MPU6050 · BMP280 · GPS · ToF',
      'GSM Safety & IoT Telemetry',
      'PSPAC (2026) & IRJET Papers',
    ],
    bgClass: 'bg-lilac',
  },
];

export const PROJECT_FILTERS: FilterOption[] = [
  { id: 'all', label: 'All' },
  { id: 'industrial', label: 'Industrial & SCADA' },
  { id: 'embedded', label: 'Embedded & Hardware' },
  { id: 'academic', label: 'Academic & Research' },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Embedded System Engineer',
    company: 'Abhinav DigiCompSoft Services Pvt. Ltd.',
    location: 'Pune, India',
    period: 'April 13, 2026 – Present',
    bgClass: 'bg-peach',
    summary:
      'Bridging embedded hardware and application software across industrial electronics, SCADA, and automation projects.',
    bullets: [
      'Industrial Power & SCADA Systems: Power plant management & SCADA for P.U.R.E (Borama), conveyor belt monitoring SCADA for Shree Vibration, UPS report generation for Krycard, and Vertiv Device HUB.',
      'Hardware Manufacturing & Protocol Integration: Production & firmware/software integration for Prolite TDN multi-protocol boards, E-Paper displays, RFID turnstile tripod gates, Adwin battery analyzers, and Solarica testing kits.',
      'Automated Quality Control: Camera vision-based product quality control inspection systems for Ritab Mechanical Company.',
    ],
  },
  {
    role: 'Intern (6 Months)',
    company: 'Dr. Vishwanath Karad MIT World Peace University (MIT-WPU)',
    location: 'Pune, India',
    period: 'February 2026 – July 2026',
    bgClass: 'bg-mint',
    summary:
      'Academic and technical internship focusing on VLSI and embedded systems applications, hardware interfacing, and validation.',
    bullets: [
      'Completed hands-on VLSI and embedded systems validation, sensor interfacing, and experimental documentation.',
    ],
  },
  {
    role: 'Operational Support',
    company: 'Wireless Communication Department of Police',
    location: 'Aurangabad, India',
    period: 'Public Safety Communications',
    bgClass: 'bg-lilac',
    summary:
      'Maintained and configured wireless communication infrastructure for public safety networks.',
    bullets: [
      'Oversaw HAM radios and repeater stations to support reliable wireless communication operations.',
    ],
  },
  {
    role: 'Intern (26 Weeks)',
    company: 'Customized Industrial Solutions',
    location: 'Remote / Aurangabad',
    period: '26 Weeks',
    bgClass: 'bg-surface',
    summary:
      'Developed and supported full-stack web applications tailored to industrial client requirements.',
    bullets: [
      'Built software product solutions and web application modules aligned with client workflows.',
    ],
  },
  {
    role: 'Intern (12 Weeks)',
    company: 'Luans Electronics',
    location: 'Aurangabad, India',
    period: '12 Weeks',
    bgClass: 'bg-surface',
    summary: 'Hands-on manufacturing of electronic student trainer kits.',
    bullets: [
      'Performed PCB fabrication, component assembly, and final product quality checks.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: 'P.U.R.E Borama SCADA & Vertiv Device HUB',
    tag: 'Industrial & SCADA',
    category: 'industrial',
    bgClass: 'bg-mint',
    year: '2026',
    role: 'Embedded System Engineer',
    domain: 'Industrial Power & Automation',
    techStack: ['SCADA', 'Siemens S7 PLC', 'Power Monitoring', 'Report Automation'],
    short:
      'Industrial power plant management, SCADA dashboards, and UPS test/report generation systems.',
    points: [
      'Power plant SCADA development (Borama location)',
      'Conveyor monitoring SCADA for Shree Vibration',
      'Krycard UPS report generation & Vertiv Device HUB',
    ],
  },
  {
    title: 'Multi-Protocol Boards & Hardware Kits',
    tag: 'Embedded & Hardware',
    category: 'embedded',
    bgClass: 'bg-peach',
    year: '2026',
    role: 'Hardware & Integration Engineer',
    domain: 'Electronics Manufacturing',
    techStack: ['PCB Assembly', 'Multi-Protocol Boards', 'E-Paper', 'RFID Access'],
    short:
      'Production and firmware/software integration across industrial boards, displays, and access gates.',
    points: [
      'Prolite TDN multi-protocol boards',
      'E-Paper display manufacturing & RFID turnstile gates',
      'Adwin battery analyzers & Solarica testing kits',
    ],
  },
  {
    title: 'Camera Vision Quality Control',
    tag: 'Industrial & SCADA',
    category: 'industrial',
    bgClass: 'bg-lilac',
    year: '2026',
    role: 'Integration Support Engineer',
    domain: 'Automated Optical Inspection',
    techStack: ['Camera Vision', 'Industrial QC', 'Hardware-Software Bridge'],
    short:
      'Assisted in automated optical/camera-vision product inspection systems for Ritab Mechanical Company.',
    points: [
      'Industrial quality control inspection workflow',
      'Hardware-to-software integration support',
    ],
  },
  {
    title: 'STM32F411 UAV Flight Controller (PSPAC 2026)',
    tag: 'Academic & Research',
    category: 'academic',
    bgClass: 'bg-marigold-card',
    year: '2026',
    role: 'Lead Researcher & Developer',
    domain: 'Embedded Flight Systems',
    techStack: ['STM32F411', 'C / C++', '500-Hz PID', 'DMA', 'MPU6050', 'BMP280', 'GPS'],
    short:
      'Custom ARM Cortex-M4 quadrotor flight controller with 500-Hz PID control, DMA, and blackbox logging.',
    points: [
      'Published in Power System Protection and Control (Vol. 54, Issue 3, 2026)',
      'Integrates MPU6050, BMP280, QMC5883L, NEO-6M GPS, ToF & W25QXX Flash',
    ],
  },
  {
    title: 'CNG/LPG Gas Detection & Accident Prevention',
    tag: 'Academic & Research',
    category: 'academic',
    bgClass: 'bg-surface',
    year: '2023',
    role: 'Project Developer',
    domain: 'Safety & Embedded Sensing',
    techStack: ['Microcontrollers', 'MQ Gas Sensors', 'GSM Module', 'SMS Alerts'],
    short:
      'Microcontroller-based gas monitoring with MQ-series sensors and automated GSM SMS alerts.',
    points: [
      'Real-time safety threshold monitoring',
      'Automated SMS notification via GSM module',
    ],
  },
  {
    title: 'IoT Traffic Signal & Vehicle E-Challan',
    tag: 'Embedded & Hardware',
    category: 'embedded',
    bgClass: 'bg-surface',
    year: '2022–2023',
    role: 'System Designer',
    domain: 'Smart City & IoT',
    techStack: ['IoT Sensing', 'Adaptive Signal Logic', 'UAV Concept'],
    short:
      'Smart city adaptive signal timing proof-of-concept and UAV-based traffic enforcement concept.',
    points: [
      'Real-time vehicle density monitoring',
      'Conceptualized automated UAV drone enforcement',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Embedded Systems & Hardware',
    bgClass: 'bg-peach',
    items: [
      'Microcontrollers',
      'PCB Fabrication',
      'Component Assembly',
      'Wiring & Enclosure Design',
      'Circuit Designing',
      'Multi-Protocol Boards',
      'E-Paper Displays',
      'RFID Access Systems',
    ],
  },
  {
    title: 'Industrial Automation & Vision',
    bgClass: 'bg-mint',
    items: [
      'Siemens S7-1500 PLC',
      'Siemens S7-1200 PLC',
      'SCADA Development',
      'Camera Vision QC',
    ],
  },
  {
    title: 'Languages & Communications',
    bgClass: 'bg-lilac',
    items: [
      'C / C++',
      'Python',
      'Full Stack Java',
      'Angular & TypeScript',
      'Wireless Ops',
      'HAM Radios',
      'Repeater Stations',
      'GSM Integration',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'M.Tech in VLSI & Embedded Systems',
    institution: 'Dr. Vishwanath Karad MIT World Peace University, Pune',
    score: '7.31 CGPA',
    period: '2024–2026',
  },
  {
    degree: 'B.Tech in Electronics & Telecommunications',
    institution: "MGM's Jawaharlal Nehru Engineering College, Aurangabad",
    score: '8.58 CGPA',
    period: '2020–2023',
  },
  {
    degree: 'Diploma in Electronics & Telecommunications',
    institution: "MGM's Polytechnic College, Aurangabad",
    score: '88.53%',
    period: '2016–2020',
  },
];

export const HIGHLIGHTS: HighlightItem[] = [
  {
    title: 'Certifications',
    bgClass: 'bg-peach-soft',
    text: "Full Stack Java Development (Giri's Tech Hub, Pune) & Basic to Advanced PLC Programming (Innovation Incubation Centre, JNEC).",
  },
  {
    title: 'Publications',
    bgClass: 'bg-lilac-soft',
    text: 'Research papers published in IRJET (International Research Journal of Engineering and Technology) and PSPAC (Power System Protection and Control, Vol. 54, Issue 3, 2026 — STM32F411 UAV Flight Controller).',
  },
  {
    title: 'Conferences & Exhibitions',
    bgClass: 'bg-mint-soft',
    text: 'Attended VLSID 2025 (Bengaluru), VLSID 2026 (Pune), and the EFY Industrial Exhibition.',
  },
];
