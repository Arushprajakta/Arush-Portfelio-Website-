import {
  EducationItem,
  ExperienceItem,
  FilterOption,
  HighlightItem,
  ProjectItem,
  SkillGroup,
} from '../models/portfolio.model';

export const CONTACT_INFO = {
  fullName: 'Arush Vijaykant Nyayadhish',
  email: 'mrarushnyayadhish@gmail.com',
  primaryPhoneDisplay: '+91 77219 59316',
  primaryPhoneHref: 'tel:+917721959316',
  altPhoneDisplay: '+91 95116 56721',
  altPhoneHref: 'tel:+919511656721',
  whatsappNumber: '917721959316',
  location: 'Pune / Aurangabad, India',
};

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
    bgClass: 'bg-white',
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
    bgClass: 'bg-white',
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
    bgClass: 'bg-marigold/30',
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
    bgClass: 'bg-white',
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
    bgClass: 'bg-white',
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
    bgClass: 'bg-peach/70',
    text: "Full Stack Java Development (Giri's Tech Hub, Pune) & Basic to Advanced PLC Programming (Innovation Incubation Centre, JNEC).",
  },
  {
    title: 'Publications',
    bgClass: 'bg-lilac/70',
    text: 'Research papers published in IRJET (International Research Journal of Engineering and Technology) and PSPAC (Power System Protection and Control, Vol. 54, Issue 3, 2026 — STM32F411 UAV Flight Controller).',
  },
  {
    title: 'Conferences & Exhibitions',
    bgClass: 'bg-mint/70',
    text: 'Attended VLSID 2025 (Bengaluru), VLSID 2026 (Pune), and the EFY Industrial Exhibition.',
  },
];
