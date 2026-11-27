import { McqQuestion, PartnerCollege, SubscriptionPlan } from '../types';
import clatUgImg from '../assets/exams/clat-ug.png';
import jeeMainImg from '../assets/exams/jee-main.png';
import kcetImg from '../assets/exams/kcet.png';
import cuetAccountancyImg from '../assets/exams/cuet-accountancy.png';
import bcaImg from '../assets/exams/bca.png';
import bbaImg from '../assets/exams/bba.jpg';
import neetUgImg from '../assets/exams/neet-ug.jpg';
import ailetUgImg from '../assets/exams/ailet-ug.png';
import cuetEnglishImg from '../assets/exams/cuet-english.png';
import commerceImg from '../assets/exams/commerce.png';
import cuetBusinessImg from '../assets/exams/cuet-business.png';
import comedkImg from '../assets/exams/comedk.png';
import christLogo from '../assets/colleges/christ.png';
import rvLogo from '../assets/colleges/rv.png';
import bmsceLogo from '../assets/colleges/bmsce.png';
import msritLogo from '../assets/colleges/msrit.png';
import pesLogo from '../assets/colleges/pes.png';
import bitsLogo from '../assets/colleges/bits.png';
import vitLogo from '../assets/colleges/vit.png';
import srmLogo from '../assets/colleges/srm.png';
import clatLogo from '../assets/colleges/clat.png';
import sjuLogo from '../assets/colleges/sju.png';
import mccLogo from '../assets/colleges/mcc.png';
import sjccLogo from '../assets/colleges/sjcc.png';
import manipalLogo from '../assets/colleges/manipal.png';
import jainLogo from '../assets/colleges/jain.png';
import nmimsLogo from '../assets/colleges/nmims.png';
import nitteLogo from '../assets/colleges/nitte.png';
import symbiosisLogo from '../assets/colleges/symbiosis.png';

export const WHATSAPP_NUMBER = '919731998555';
export const SUPPORT_PHONE = '9731998555';
export const SUPPORT_HOURS = '10:00 AM - 9:00 PM';
export const SUPPORT_EMAIL = 'support@studententrance.com';

export const INDIAN_STATES = [
  'Andaman and Nicobar Islands', 'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar',
  'Chandigarh', 'Chhattisgarh', 'Dadra and Nagar Haveli', 'Daman and Diu', 'Delhi', 'Goa',
  'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jammu and Kashmir', 'Jharkhand', 'Karnataka',
  'Kerala', 'Ladakh', 'Lakshadweep', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya',
  'Mizoram', 'Nagaland', 'Odisha', 'Pondicherry', 'Punjab', 'Rajasthan', 'Sikkim',
  'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
];

export const PUC_BOARDS = ['CBSE', 'ICSE', 'STATE', 'Other'];

export const UG_PROGRAMS = [
  'ENGINEERING', 'LAW', 'BBA', 'BCOM', 'BSC', 'BA', 'MBBS', 'BDS', 'MBA / PG', 'DESIGN', 'Other',
];

export const PARTNER_COLLEGES: PartnerCollege[] = [
  // Row 1
  {
    id: 'christ',
    name: 'Christ (Deemed to be University)',
    shortName: 'CHRIST',
    logo: christLogo,
    city: 'Bengaluru',
    category: 'Law · BBA · B.Com · B.Tech',
    programs: ['BBA', 'BA LLB', 'B.Com (Hons)', 'B.Tech', 'MBA'],
    accentColor: '#1d4ed8',
    bgTint: '#eff6ff',
    feeSummary: '₹1.35L – ₹2.45L / year (Program-wise merit & management support)',
    entranceAccepted: 'Christ Entrance Test (ET) + Micro Presentation + PI',
    row: 1,
  },
  {
    id: 'rv',
    name: 'RV Institutions (RVCE / RVU)',
    shortName: 'RVCE',
    logo: rvLogo,
    city: 'Bengaluru',
    category: 'Engineering · Design · Law',
    programs: ['B.E. CSE', 'ECE', 'AI & ML', 'B.Des', 'BBA'],
    accentColor: '#dc2626',
    bgTint: '#fef2f2',
    feeSummary: 'KCET / COMEDK / Management Seat Structure available on request',
    entranceAccepted: 'KCET, COMEDK, JEE Main, RVSAT',
    row: 1,
  },
  {
    id: 'bmsce',
    name: 'B.M.S. College of Engineering',
    shortName: 'BMSCE',
    logo: bmsceLogo,
    city: 'Bengaluru',
    category: 'Engineering & Architecture',
    programs: ['B.E. CSE', 'ISE', 'Aerospace', 'Biotech', 'B.Arch'],
    accentColor: '#0f766e',
    bgTint: '#f0fdfa',
    feeSummary: 'KCET / COMEDK / Direct Management Quota Guidance',
    entranceAccepted: 'KCET, COMEDK, NATA',
    row: 1,
  },
  {
    id: 'msrit',
    name: 'Ramaiah Institute of Technology',
    shortName: 'MSRIT',
    logo: msritLogo,
    city: 'Bengaluru',
    category: 'Engineering & Mgmt',
    programs: ['B.E. CSE', 'AI & DS', 'Mechanical', 'MBA'],
    accentColor: '#991b1b',
    bgTint: '#fef2f2',
    feeSummary: 'Detailed Branch-Wise & Advance Seat Blocking Support',
    entranceAccepted: 'KCET, COMEDK, PGCET, MAT/CMAT',
    row: 1,
  },
  {
    id: 'pes',
    name: 'PES University',
    shortName: 'PES',
    logo: pesLogo,
    city: 'Bengaluru',
    category: 'Engineering · BBA · Law',
    programs: ['B.Tech CSE', 'BBA', 'B.Des', 'BA LLB', 'MCA'],
    accentColor: '#ea580c',
    bgTint: '#fff7ed',
    feeSummary: 'PESSAT / JEE / KCET & Direct Seat Fee Breakdown',
    entranceAccepted: 'PESSAT, KCET, JEE Main, CLAT',
    row: 1,
  },
  {
    id: 'bits',
    name: 'BITS Pilani',
    shortName: 'BITS',
    logo: bitsLogo,
    city: 'Pilani · Goa · Hyd',
    category: 'Premier Engineering',
    programs: ['B.E. CSE', 'EEE', 'Mechanical', 'M.Sc Dual'],
    accentColor: '#1e3a8a',
    bgTint: '#eff6ff',
    feeSummary: 'BITSAT Prep + Mock Tests + Previous Year Papers (2015–2025)',
    entranceAccepted: 'BITSAT',
    row: 1,
  },
  {
    id: 'vit',
    name: 'VIT Vellore & Chennai',
    shortName: 'VIT',
    logo: vitLogo,
    city: 'Vellore · Chennai',
    category: 'Engineering & Sciences',
    programs: ['B.Tech CSE', 'Bioengineering', 'BBA', 'B.Des'],
    accentColor: '#2563eb',
    bgTint: '#eff6ff',
    feeSummary: 'Category 1–5 Fee Tiers & VITEEE Rank Predictor Support',
    entranceAccepted: 'VITEEE, UCEED, CLAT',
    row: 1,
  },
  {
    id: 'srm',
    name: 'SRM Institute (SRMJEEE)',
    shortName: 'SRM',
    logo: srmLogo,
    city: 'Chennai · Delhi NCR',
    category: 'Engineering & Medical',
    programs: ['B.Tech', 'MBBS', 'BBA', 'B.Arch'],
    accentColor: '#0369a1',
    bgTint: '#f0f9ff',
    feeSummary: 'SRMJEEE Scholarship & Direct Campus Fee Details',
    entranceAccepted: 'SRMJEEE, NEET, JEE Main',
    row: 1,
  },
  {
    id: 'iitjee',
    name: 'IIT-JEE (Main & Advanced)',
    shortName: 'IIT-JEE',
    logo: jeeMainImg,
    city: 'All India',
    category: 'National Engineering',
    programs: ['B.Tech', 'B.Arch', 'Dual Degree'],
    accentColor: '#b45309',
    bgTint: '#fffbeb',
    feeSummary: 'Full PYP Archive (2015–2025) & NTA Pattern Mock Series',
    entranceAccepted: 'JEE Main & JEE Advanced',
    row: 1,
  },
  {
    id: 'clat',
    name: 'CLAT (NLUs Consortium)',
    shortName: 'CLAT',
    logo: clatLogo,
    city: 'All India NLUs',
    category: 'National Law Entrance',
    programs: ['BA LLB (Hons)', 'BBA LLB', 'LLM'],
    accentColor: '#7c3aed',
    bgTint: '#f5f3ff',
    feeSummary: '20 Mock Tests + 32 Practice Papers + 2015–2024 PYPs',
    entranceAccepted: 'CLAT UG & CLAT PG',
    row: 1,
  },
  // Row 2
  {
    id: 'sju',
    name: "St. Joseph's University (SJU)",
    shortName: 'SJU',
    logo: sjuLogo,
    city: 'Bengaluru',
    category: 'Arts · Science · Commerce',
    programs: ['B.Com', 'BBA', 'BCA', 'B.Sc', 'BA Visual Comm'],
    accentColor: '#15803d',
    bgTint: '#f0fdf4',
    feeSummary: 'Complete Application, Entrance Test & Interview Prep Support',
    entranceAccepted: 'SJU Entrance Test (SJUET) & Interview',
    row: 2,
  },
  {
    id: 'mcc',
    name: 'Mount Carmel College (MCC)',
    shortName: 'MCC',
    logo: mccLogo,
    city: 'Bengaluru',
    category: 'Commerce · Mgmt · Arts',
    programs: ['BBA', 'B.Com', 'B.Sc Fashion', 'BA Journalism'],
    accentColor: '#9f1239',
    bgTint: '#fff1f2',
    feeSummary: 'Admission Timeline, Fee Structure & Application Guidance',
    entranceAccepted: 'MCC Entrance & Personal Interview',
    row: 2,
  },
  {
    id: 'sjcc',
    name: "St. Joseph's College of Commerce",
    shortName: 'SJCC',
    logo: sjccLogo,
    city: 'Bengaluru',
    category: 'Commerce & Finance',
    programs: ['B.Com (Regular/Analytics)', 'BBA', 'B.Com International'],
    accentColor: '#1e40af',
    bgTint: '#eff6ff',
    feeSummary: 'SJCC Entrance Mock Tests & Counselling Support',
    entranceAccepted: 'SJCC Entrance Test (SMAT)',
    row: 2,
  },
  {
    id: 'manipal',
    name: 'Manipal Academy (MAHE / MIT)',
    shortName: 'MANIPAL',
    logo: manipalLogo,
    city: 'Manipal · Bengaluru',
    category: 'Engg · Medical · Mgmt',
    programs: ['B.Tech', 'MBBS', 'BBA', 'B.Des', 'Mass Comm'],
    accentColor: '#c2410c',
    bgTint: '#fff7ed',
    feeSummary: 'MET Mock Series + Campus Fee Structure & Counselling',
    entranceAccepted: 'MET (Manipal Entrance Test), NEET',
    row: 2,
  },
  {
    id: 'jain',
    name: 'Jain (Deemed-to-be University)',
    shortName: 'JAIN',
    logo: jainLogo,
    city: 'Bengaluru',
    category: 'Engineering · BBA · Law',
    programs: ['B.Tech', 'BBA', 'B.Com', 'BCA', 'B.Des'],
    accentColor: '#0f172a',
    bgTint: '#f1f5f9',
    feeSummary: 'JET Entrance Support + Scholarship & Direct Admission Info',
    entranceAccepted: 'JET (Jain Entrance Test)',
    row: 2,
  },
  {
    id: 'nmims',
    name: 'SVKM’s NMIMS University',
    shortName: 'NMIMS',
    logo: nmimsLogo,
    city: 'Mumbai · Bengaluru',
    category: 'BBA · B.Tech · Law · MBA',
    programs: ['BBA (NPAT)', 'B.Tech', 'BA LLB', 'MBA (NMAT)'],
    accentColor: '#b91c1c',
    bgTint: '#fef2f2',
    feeSummary: 'NPAT & NMAT Test Series + Campus Seat Guidance',
    entranceAccepted: 'NPAT, NMAT, CLAT',
    row: 2,
  },
  {
    id: 'nitte',
    name: 'NITTE (Deemed to be University)',
    shortName: 'NITTE',
    logo: nitteLogo,
    city: 'Mangaluru · Bengaluru',
    category: 'Engineering · Medical',
    programs: ['B.Tech', 'MBBS', 'BDS', 'B.Pharm', 'MBA'],
    accentColor: '#1d4ed8',
    bgTint: '#eff6ff',
    feeSummary: 'NUCAT Exam Prep + Management Fee Structure Support',
    entranceAccepted: 'NUCAT, KCET, COMEDK, NEET',
    row: 2,
  },
  {
    id: 'symbiosis',
    name: 'Symbiosis International (SIU)',
    shortName: 'SYMBIOSIS',
    logo: symbiosisLogo,
    city: 'Pune · Noida · Bengaluru',
    category: 'Law · BBA · Design · MBA',
    programs: ['BBA (SET)', 'BA LLB (SLAT)', 'B.Tech (SITEEE)', 'MBA (SNAP)'],
    accentColor: '#dc2626',
    bgTint: '#fef2f2',
    feeSummary: 'SET, SLAT (105 Tests), SNAP Mock Papers & PI Prep',
    entranceAccepted: 'SET, SLAT, SITEEE, SNAP',
    row: 2,
  },
  {
    id: 'cuet',
    name: 'CUET (Central Universities)',
    shortName: 'CUET',
    logo: cuetAccountancyImg,
    city: 'DU · BHU · JNU · All India',
    category: 'UG & PG Domain Tests',
    programs: ['B.Com (Hons)', 'BA (Hons)', 'B.Sc', 'BBA / BMS'],
    accentColor: '#059669',
    bgTint: '#ecfdf5',
    feeSummary: '17 CUET UG Subject Series + PYPs + Daily Quizzes',
    entranceAccepted: 'CUET UG & CUET PG',
    row: 2,
  },
  {
    id: 'kcet',
    name: 'KEA KCET & COMEDK UGET',
    shortName: 'KCET / COMEDK',
    logo: kcetImg,
    city: 'Karnataka',
    category: 'State Engineering & Agri',
    programs: ['B.E. / B.Tech', 'B.Sc Agriculture', 'B.Pharm'],
    accentColor: '#6d28d9',
    bgTint: '#f5f3ff',
    feeSummary: 'Chapter-wise Practice + 10-Year Karnataka PYPs',
    entranceAccepted: 'KCET & COMEDK UGET',
    row: 2,
  },
];

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'beginner',
    name: 'Beginner',
    price: 1499,
    originalPrice: 1999,
    duration: '1 Month / 30 Days',
    days: 30,
    features: [
      'Previous Question Papers (All Years)',
      'Full-Length Mock Tests',
      'Daily Current Affairs',
      'Daily Updated Free Quizzes',
      'Exam Calendar & Alerts',
    ],
  },
  {
    id: 'achiever',
    name: 'Achiever',
    price: 2599,
    originalPrice: 3499,
    duration: '3 Months / 90 Days',
    days: 90,
    badge: 'Save 26%',
    features: [
      'Previous Question Papers (All Years)',
      'Full-Length & Sectional Mock Tests',
      'Daily Current Affairs & News',
      'Daily Quizzes & Exam Calendar',
      'Counsellor Support via Email',
    ],
  },
  {
    id: 'champion',
    name: 'Champion',
    price: 3699,
    originalPrice: 4500,
    duration: '6 Months / 180 Days',
    days: 180,
    badge: 'Most Popular',
    highlight: true,
    features: [
      'Previous Question Papers + E-Library PDFs',
      'Unlimited Mock & Topic-Wise Tests',
      'Current Affairs + Daily Quizzes',
      'Exam Calendar & Rank Predictor',
      'Priority Counsellor Support via WhatsApp',
    ],
  },
  {
    id: 'performer',
    name: 'Performer',
    price: 5999,
    originalPrice: 6999,
    duration: '1 Year / 365 Days',
    days: 365,
    badge: 'Complete Pack',
    features: [
      'All Test Series & 1000+ E-Library PDFs',
      'Direct Admission Guidance (Top Colleges)',
      'Personal Interview Tips & Mock PI',
      '2 Dedicated Counselling Sessions (Online/Offline)',
      'Detailed Fee Structure & Seat Blocking Help',
    ],
  },
];

export const MEGA_PACKAGES = [
  { days: 30, label: '30 Days', price: 2499, original: 2999, save: 'Save 17%' },
  { days: 90, label: '90 Days', price: 6999, original: 7999, save: 'Save 13%' },
  { days: 180, label: '180 Days', price: 10999, original: 12999, save: 'Save 15%' },
  { days: 365, label: '365 Days', price: 14999, original: 18999, save: 'Save 21%' },
];

export const TRENDING_EXAMS = [
  { name: 'CLAT UG', stream: 'Law, Arts, Commerce', attempted: 36, tests: 161, pyps: '2015–2024', tag: 'Law', image: clatUgImg },
  { name: 'JEE Main & Advanced', stream: 'Engineering Entrance', attempted: 142, tests: 240, pyps: '2015–2025', tag: 'Engineering', image: jeeMainImg },
  { name: 'Karnataka KCET', stream: 'Engineering Entrance', attempted: 118, tests: 134, pyps: '2016–2025', tag: 'State Engg', image: kcetImg },
  { name: 'CUET UG Accountancy', stream: 'CUET', attempted: 64, tests: 95, pyps: '2022–2025', tag: 'CUET', image: cuetAccountancyImg },
  { name: 'BCA Entrance', stream: 'Computer & Information Technology', attempted: 130, tests: 88, pyps: '2018–2024', tag: 'IT', image: bcaImg },
  { name: 'BBA Entrance (SET / NPAT)', stream: 'Management', attempted: 94, tests: 112, pyps: '2017–2024', tag: 'Management', image: bbaImg },
  { name: 'NEET UG', stream: 'Medical', attempted: 156, tests: 210, pyps: '2015–2025', tag: 'Medical', image: neetUgImg },
  { name: 'AILET (UG)', stream: 'Law, Arts, Commerce', attempted: 20, tests: 74, pyps: '2016–2024', tag: 'Law', image: ailetUgImg },
  { name: 'CUET UG English', stream: 'CUET', attempted: 32, tests: 82, pyps: '2022–2025', tag: 'CUET', image: cuetEnglishImg },
  { name: 'Commerce (CA / B.Com)', stream: 'Law, Arts, Commerce', attempted: 90, tests: 110, pyps: '2018–2024', tag: 'Commerce', image: commerceImg },
  { name: 'CUET UG Business Studies', stream: 'CUET', attempted: 21, tests: 76, pyps: '2022–2025', tag: 'CUET', image: cuetBusinessImg },
  { name: 'COMEDK UGET', stream: 'Engineering Entrance', attempted: 87, tests: 120, pyps: '2016–2025', tag: 'Engineering', image: comedkImg },
];

export const DEMO_VIDEOS = [
  {
    id: 'v1',
    title: 'Login / Signup & Form Guide',
    subtitle: 'How to create your Student Entrance account & unlock free papers',
    duration: '01:15',
    category: 'Panel Demo',
    badge: 'Walkthrough',
  },
  {
    id: 'v2',
    title: 'Membership & Activation Key',
    subtitle: 'How to activate your 10-digit key or choose Beginner to Performer plan',
    duration: '01:40',
    category: 'Panel Demo',
    badge: 'Plans',
  },
  {
    id: 'v3',
    title: 'Mock Test & PYP Simulator',
    subtitle: 'Real-time CBT exam interface with instant State & All-India rank analysis',
    duration: '02:05',
    category: 'Panel Demo',
    badge: 'Mock Test',
  },
  {
    id: 'v4',
    title: 'E-Library & Previous Papers (PDFs)',
    subtitle: 'Download solved previous year entrance test papers & 1,000+ study guides',
    duration: '01:28',
    category: 'Panel Demo',
    badge: 'E-Library',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Ananya Sharma',
    target: 'Selected: Christ University (BBA) & NMIMS NPAT',
    quote: 'Solving the previous year papers and daily 10-minute quizzes built my speed before the actual entrance test. The counselling call also helped my parents compare fee structures clearly.',
  },
  {
    name: 'Rohan Kulkarni',
    target: 'Rank Top 2% in KCET & COMEDK · MSRIT CSE',
    quote: 'Having KCET, COMEDK, and JEE Main chapter-wise tests in one dashboard saved hours. Instant explanations after every mock test fixed my weak Physics topics.',
  },
  {
    name: 'Meera Nair',
    target: 'CLAT UG & SLAT Qualifier',
    quote: 'The 2015–2024 CLAT previous year paper archive and Legal Reasoning sectional tests felt identical to the real consortium paper.',
  },
];

export const CURRENT_AFFAIRS_ITEMS = [
  {
    id: 'ca1',
    tag: 'Current Affairs',
    date: 'Nov 2026',
    title: 'NTA Releases Updated Entrance Calendar for JEE Main, CUET UG & NEET 2027',
    summary: 'Key registration windows, syllabus rationalizations, and domain subject guidelines for upcoming undergraduate admission cycles.',
  },
  {
    id: 'ca2',
    tag: 'Daily News',
    date: 'Nov 2026',
    title: 'Bengaluru Universities Announce Early Round Interview Schedules for BBA, B.Com & Law',
    summary: 'Christ University, St. Joseph’s University, and PES begin early application portals with micro-presentation prep tips.',
  },
  {
    id: 'ca3',
    tag: 'Current Affairs',
    date: 'Nov 2026',
    title: 'CLAT Consortium Legal & Constitutional GK Digest — Monthly Capsule',
    summary: 'Landmark Supreme Court judgements, new Bills, and international summits curated for Law & Management entrance aspirants.',
  },
];

export const EXAM_CALENDAR_ITEMS = [
  { exam: 'CLAT UG / PG', window: 'Dec 2026', stream: 'Law', status: 'Mock & PYP Active' },
  { exam: 'JEE Main Session 1', window: 'Jan 2027', stream: 'Engineering', status: 'PYP 2015–2025 Live' },
  { exam: 'Christ University ET (Round 1)', window: 'Feb – Apr 2027', stream: 'BBA / B.Com / Law', status: 'Counselling Open' },
  { exam: 'CUET UG', window: 'May 2027', stream: 'Central Universities', status: '17 Domains Ready' },
  { exam: 'KEA KCET & COMEDK UGET', window: 'Apr – May 2027', stream: 'Engineering', status: 'Daily Quizzes Live' },
  { exam: 'NEET UG', window: 'May 2027', stream: 'Medical', status: 'Full Mock Series' },
];

export const SAMPLE_MCQS: Record<string, McqQuestion[]> = {
  law: [
    {
      id: 1,
      subject: 'Legal Reasoning',
      question: 'Under the Indian Contract Act, 1872, an agreement enforceable by law is termed as:',
      options: ['A valid offer', 'A contract', 'A voidable promise', 'A quasi-agreement'],
      correctIndex: 1,
      explanation: 'Section 2(h) of the Indian Contract Act, 1872 defines a contract as an agreement enforceable by law.',
    },
    {
      id: 2,
      subject: 'Constitutional Law',
      question: 'Which Article of the Indian Constitution guarantees the Right to Constitutional Remedies?',
      options: ['Article 19', 'Article 21', 'Article 32', 'Article 226'],
      correctIndex: 2,
      explanation: 'Article 32 empowers citizens to move the Supreme Court directly for enforcement of Fundamental Rights.',
    },
    {
      id: 3,
      subject: 'Logical Reasoning',
      question: 'All advocates are graduates. Some graduates are researchers. Which conclusion necessarily follows?',
      options: [
        'All advocates are researchers',
        'Some researchers are advocates',
        'No advocate is a researcher',
        'None of the above necessarily follows',
      ],
      correctIndex: 3,
      explanation: 'The middle term "graduates" is undistributed in both premises, so no definite overlap between advocates and researchers can be concluded.',
    },
  ],
  engineering: [
    {
      id: 1,
      subject: 'Physics',
      question: 'If the kinetic energy of a body becomes 4 times its initial value, its linear momentum increases by:',
      options: ['2 times', '4 times', '√2 times', '16 times'],
      correctIndex: 0,
      explanation: 'Since p = √(2mK), multiplying K by 4 multiplies momentum p by √4 = 2 times.',
    },
    {
      id: 2,
      subject: 'Mathematics',
      question: 'What is the derivative of f(x) = ln(x² + 1) with respect to x?',
      options: ['1 / (x² + 1)', '2x / (x² + 1)', '2 / (x² + 1)', 'x / (x² + 1)'],
      correctIndex: 1,
      explanation: 'By the chain rule, d/dx [ln(x² + 1)] = (1 / (x² + 1)) · (2x) = 2x / (x² + 1).',
    },
    {
      id: 3,
      subject: 'Chemistry',
      question: 'Which hybridization is exhibited by the central carbon atom in ethyne (C₂H₂)?',
      options: ['sp³', 'sp²', 'sp', 'dsp²'],
      correctIndex: 2,
      explanation: 'Each carbon atom in ethyne forms two sigma bonds (one C-H and one C-C) and two pi bonds, corresponding to sp hybridization.',
    },
  ],
  default: [
    {
      id: 1,
      subject: 'Quantitative Aptitude',
      question: 'A student scores 75% in Mock 1 and improves by 20% of that score in Mock 2. What is the Mock 2 percentage?',
      options: ['85%', '90%', '95%', '88%'],
      correctIndex: 1,
      explanation: '20% of 75 is 15. Adding 15 to 75 gives 90%.',
    },
    {
      id: 2,
      subject: 'Verbal Ability',
      question: 'Choose the word closest in meaning to "PRAGMATIC":',
      options: ['Idealistic', 'Practical', 'Ambiguous', 'Theoretical'],
      correctIndex: 1,
      explanation: '"Pragmatic" means dealing with things sensibly and realistically in a practical way.',
    },
    {
      id: 3,
      subject: 'General Awareness',
      question: 'Which body conducts the Common University Entrance Test (CUET) in India?',
      options: ['AICTE', 'UGC directly', 'National Testing Agency (NTA)', 'UPSC'],
      correctIndex: 2,
      explanation: 'CUET UG and CUET PG are conducted nationwide by the National Testing Agency (NTA).',
    },
  ],
};

export const UI_COPY = {
  en: {
    searchPlaceholder: 'Search Exams, Previous Year Papers, or Colleges...',
    examsMenu: 'Exams',
    pypMenu: 'Previous Papers',
    collegesMenu: 'Colleges',
    activationKey: 'Activation Key',
    login: 'Log In',
    signup: 'Sign Up',
    tagline: 'Increase Selection Chances by 16X',
    partnersBadge: 'Our College Partners',
    statsUsers: 'Active Students',
    statsExams: 'Entrance Exams',
    statsTests: 'Tests & Papers',
  },
  hi: {
    searchPlaceholder: 'परीक्षाएं, पिछले वर्ष के प्रश्नपत्र या कॉलेज खोजें...',
    examsMenu: 'परीक्षाएं',
    pypMenu: 'पिछले प्रश्नपत्र',
    collegesMenu: 'कॉलेज',
    activationKey: 'एक्टिवेशन की',
    login: 'लॉग इन',
    signup: 'साइन अप',
    tagline: 'चयन की संभावना 16 गुना बढ़ाएं',
    partnersBadge: 'हमारे कॉलेज पार्टनर्स',
    statsUsers: 'सक्रिय छात्र',
    statsExams: 'प्रवेश परीक्षाएं',
    statsTests: 'टेस्ट और पेपर्स',
  },
  es: {
    searchPlaceholder: 'Buscar exámenes, exámenes anteriores o universidades...',
    examsMenu: 'Exámenes',
    pypMenu: 'Exámenes Anteriores',
    collegesMenu: 'Universidades',
    activationKey: 'Clave de Activación',
    login: 'Iniciar Sesión',
    signup: 'Registrarse',
    tagline: 'Aumenta tus Probabilidades 16X',
    partnersBadge: 'Universidades Asociadas',
    statsUsers: 'Estudiantes Activos',
    statsExams: 'Exámenes de Ingreso',
    statsTests: 'Pruebas y Exámenes',
  },
} as const;
