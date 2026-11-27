import { ExamStream } from '../types';

export const EXAM_STREAMS: ExamStream[] = [
  {
    id: 530,
    name: 'Law, Arts, Commerce',
    slug: 'law-arts-commerce',
    icon: 'Scale',
    color: '#4f46e5',
    subcategories: [
      {
        name: 'Law Entrance',
        exams: [
          'CLAT UG', 'CLAT (PG)', 'DU LLB', 'AILET (UG)', 'SLAT', 'KLEE LLB Entrance',
          'MH CET - LLB (3 Years)', 'MH CET LLB 5 Years', 'Calcutta University Law Entrance',
          'PU Law', 'Rajasthan University Law Entrance Test',
        ],
      },
      {
        name: 'Chartered Accountancy & Commerce',
        exams: ['CA Foundation', 'Integrated Professional Competence Course (IPCC)', 'CMA Foundation', 'Commerce', 'AIBE (Bar Council)'],
      },
      {
        name: 'Arts & Humanities',
        exams: ['TISS Bachelors Admission Test (TISS BAT)', 'Gandhian Studies', 'French (Basic / Intermediate / Advanced)'],
      },
    ],
  },
  {
    id: 528,
    name: 'Engineering Entrance',
    slug: 'engineering-entrance',
    icon: 'Cpu',
    color: '#0284c7',
    subcategories: [
      {
        name: 'Engineering All India',
        exams: [
          'JEE Main & Advanced', 'BITSAT', 'Manipal Entrance Test (MET)', 'JEE B.Arch',
          'Architecture NATA', 'IISER SCB', 'AIEEA UG Exam ICAR', 'CIPET JEE', 'BVP CET',
          'NEST National Entrance Screening Test', 'AMUEEE', 'Math Question Bank',
        ],
      },
      {
        name: 'State Engineering Exams',
        exams: [
          'Karnataka Common Entrance Test (KCET)', 'COMEDK UGET', 'PESSAT', 'VITEEE',
          'SRMJEEE', 'NPAT B.Tech', 'MHT CET', 'WBJEE', 'AP EAMCET Engineering',
          'TS EAMCET Engineering', 'KEAM', 'UPSEE', 'Assam CEE', 'SLIET', 'GOA CET',
        ],
      },
      {
        name: 'Polytechnic & ITI',
        exams: ['UP Polytechnic JEECUP', 'TS POLYCET', 'Bihar Polytechnic', 'Jharkhand Polytechnic', 'ITI Entrance Exam', 'ITI Electrician / Fitter'],
      },
    ],
  },
  {
    id: 519,
    name: 'Management',
    slug: 'management',
    icon: 'Briefcase',
    color: '#7c3aed',
    subcategories: [
      {
        name: 'MBA Entrance',
        exams: [
          'CAT', 'XAT', 'SNAP', 'NMAT', 'CMAT', 'MAT', 'ATMA', 'KMAT Karnataka',
          'Karnataka PGCET', 'MAH-CET (MBA)', 'IIFT MBA IB', 'MICAT', 'IBSAT',
          'IRMA SAT', 'TANCET (MBA)', 'TSICET', 'AP ICET', 'KIITEE Management',
        ],
      },
      {
        name: 'BBA & Integrated Management (IPM)',
        exams: ['SET (Symbiosis)', 'NPAT (BBA)', 'IPM (IIM-Indore)', 'IPM IIM Rohtak', 'JIPMAT', 'BBA', 'DU-JAT', 'UGAT', 'NAT UG'],
      },
      {
        name: 'Hotel Mgmt & Specialized',
        exams: ['NCHM JEE (Hotel Mgmt & Catering)', 'MAH BHMCT CET', 'TISS NET / MAT', 'SRCC GBO', 'JBIMS M.Sc. Finance', 'IGNOU OPENMAT'],
      },
    ],
  },
  {
    id: 2513,
    name: 'CUET',
    slug: 'cuet',
    icon: 'GraduationCap',
    color: '#059669',
    subcategories: [
      {
        name: 'CUET UG Domains & Languages',
        exams: [
          'CUET UG General Test', 'CUET UG English', 'CUET UG Hindi', 'CUET UG Accountancy',
          'CUET UG Business Studies', 'CUET UG Economics', 'CUET UG Mathematics',
          'CUET UG Physics', 'CUET UG Chemistry', 'CUET UG Biology', 'CUET UG History',
          'CUET UG Political Science', 'CUET UG Sociology', 'CUET UG Psychology',
          'CUET UG Geography', 'CUET UG Computer Science/IP', 'CUET UG Physical Education',
        ],
      },
      {
        name: 'CUET PG',
        exams: ['CUET PG General MBA'],
      },
    ],
  },
  {
    id: 520,
    name: 'Medical',
    slug: 'medical',
    icon: 'Stethoscope',
    color: '#e11d48',
    subcategories: [
      {
        name: 'UG & PG Medical Entrance',
        exams: ['NEET UG', 'AIIMS', 'JIPMER', 'BHU PMT', 'NEET PG', 'NEET MDS', 'NBE DNB PDCET'],
      },
      {
        name: 'Nursing & Pharmacy',
        exams: [
          'AIIMS NORCET / Nursing Officer', 'GPAT (Pharmacy)', 'KEAM B.Pharm', 'B.Pharm Entrance',
          'RUHS B.Sc Nursing', 'KGMU Nursing Officer', 'PGIMER B.Sc Nursing', 'MH B.Sc. Nursing CET',
        ],
      },
      {
        name: 'State & International Medical',
        exams: ['TS/AP EAMCET Agri & Medical', 'UPSC CMSE', 'USMLE', 'MCAT', 'IMAT'],
      },
    ],
  },
  {
    id: 1096,
    name: 'Finance',
    slug: 'finance',
    icon: 'Landmark',
    color: '#0d9488',
    subcategories: [
      {
        name: 'Banking & Finance Certifications',
        exams: ['JAIIB', 'CAIIB (ABM / BFM / Risk / Retail)', 'IIBF Certified Credit Professional (CCP)', 'NFRA Manager'],
      },
    ],
  },
  {
    id: 522,
    name: 'Designing',
    slug: 'designing',
    icon: 'Palette',
    color: '#db2777',
    subcategories: [
      {
        name: 'Design & Architecture',
        exams: [
          'NATA (Architecture)', 'NID Bachelor of Design', 'NID Master of Design',
          'NIFT B.Des / M.Des', 'NIFT B.F.Tech', 'UCEED', 'CEED', 'MAH AAC CET',
          'FDDI AIST UG/PG', 'AIFD WAT / CAT', 'Pearl Academy Entrance Exam',
        ],
      },
    ],
  },
  {
    id: 532,
    name: 'Foreign Education',
    slug: 'foreign-education',
    icon: 'Globe',
    color: '#2563eb',
    subcategories: [
      {
        name: 'Study Abroad Tests',
        exams: ['SAT', 'SAT (Subject)', 'ACT', 'GRE', 'GMAT', 'IELTS', 'TOEFL', 'TOEIC', 'IB DP / IGCSE'],
      },
    ],
  },
  {
    id: 524,
    name: 'Computer & Information Technology',
    slug: 'computer-it',
    icon: 'Terminal',
    color: '#4338ca',
    subcategories: [
      {
        name: 'BCA & MCA Entrance',
        exams: ['BCA Entrance', 'NIMCET (NIT MCA)', 'MAH MCA CET', 'BHU MCA Entrance', 'BIT MCA', 'TANCET MCA', 'AP/TS ICET MCA', 'CCC'],
      },
    ],
  },
  {
    id: 949,
    name: 'School Level - State Boards',
    slug: 'school-state-boards',
    icon: 'BookOpen',
    color: '#ea580c',
    subcategories: [
      {
        name: '21 State Boards (Classes I–XII)',
        exams: [
          'Karnataka Board (Class X–XII PUC)', 'Maharashtra Board (SSC & HSC)', 'UP Board (Class X & XII)',
          'Tamil Nadu Board', 'Kerala SSLC', 'Bihar Board', 'West Bengal Board', 'Rajasthan Board',
          'Gujarat Board', 'MP Board', 'Telangana & AP Board', 'Haryana & Punjab Board',
        ],
      },
    ],
  },
  {
    id: 529,
    name: 'School Level - All India',
    slug: 'school-all-india',
    icon: 'Award',
    color: '#16a34a',
    subcategories: [
      {
        name: 'CBSE, ICSE & School Entrances',
        exams: [
          'CBSE (Class IX–XII Sci/Comm/Hum)', 'ICSE / ISC (Class IX–XII)', 'NIOS Board',
          'Jawahar Navodaya Entrance', 'Sainik School Entrance', 'Rashtriya Military School',
          'SOF IMO & NSO Olympiads', 'NCERT NTSE', 'KVPY', 'NTA PM Yasasvi',
        ],
      },
    ],
  },
  {
    id: 535,
    name: 'Graduate Engineering',
    slug: 'graduate-engineering',
    icon: 'Cog',
    color: '#0369a1',
    subcategories: [
      {
        name: 'GATE, IES & Technical PSU Exams',
        exams: [
          'GATE (CS/IT, EC, EE, ME, CE, IN, CH, MA)', 'IES / ESE (ME, EE, EC, CE)',
          'SSC JE (Civil / Mech / Elec)', 'RRB JE', 'BARC Engineering', 'NIC Scientist B',
          'DMRC / UPMRC / JMRC JE', 'State AE / JE Exams',
        ],
      },
    ],
  },
  {
    id: 517,
    name: 'Defence & Police',
    slug: 'defence-police',
    icon: 'Shield',
    color: '#b91c1c',
    subcategories: [
      {
        name: 'UPSC & Armed Forces',
        exams: ['UPSC NDA', 'UPSC CDS (IMA / OTA)', 'CAPF (AC)', 'AFCAT / Agniveervayu', 'Indian Navy INET / Agniveer', 'IMU CET', 'IB ACIO'],
      },
      {
        name: 'Central & State Police',
        exams: ['Delhi Police Constable / SI', 'UP Police Constable / SI', 'Karnataka State Police (KSP)', 'BSF / CRPF / CISF / SSB', 'State Police SI & Constable'],
      },
    ],
  },
  {
    id: 526,
    name: 'Teaching',
    slug: 'teaching',
    icon: 'Users',
    color: '#9333ea',
    subcategories: [
      {
        name: 'NET, TET & Recruitment',
        exams: ['NTA UGC NET (33 Subjects)', 'CSIR NET', 'CTET Paper I & II', 'KVS / NVS / DSSSB', 'UPTET / HTET / REET / KARTET', 'DU / UP / Bihar B.Ed Entrance'],
      },
    ],
  },
  {
    id: 518,
    name: 'Civil Services',
    slug: 'civil-services',
    icon: 'Building2',
    color: '#1e3a8a',
    subcategories: [
      {
        name: 'UPSC & State PSCs',
        exams: ['UPSC Prelims & PYPs', 'UPSC NCERT Series', 'KPSC (Karnataka)', 'UPPSC', 'BPSC', 'MPSC', 'RPSC RAS', 'TNPSC Group I–IV', 'WBPSC', 'MPPSC'],
      },
    ],
  },
  {
    id: 521,
    name: 'Banking',
    slug: 'banking',
    icon: 'Banknote',
    color: '#047857',
    subcategories: [
      {
        name: 'Bank PO, Clerk & SO',
        exams: ['IBPS PO & Clerk', 'SBI PO & Clerk', 'IBPS RRB Scale I / OA', 'RBI Grade B & Assistant', 'NABARD Grade A & B', 'IBPS SO & SBI CBO'],
      },
    ],
  },
  {
    id: 525,
    name: 'Government Exams',
    slug: 'government-exams',
    icon: 'FileCheck',
    color: '#475569',
    subcategories: [
      {
        name: 'Central & State Govt Boards',
        exams: ['UPSC EPFO (APFC / EO)', 'DRDO CEPTAM', 'FCI Manager / AG-III', 'FSSAI', 'High Court Judicial Services', 'UPSSSC PET', 'RSMSSB / OSSC / JKSSB'],
      },
    ],
  },
  {
    id: 531,
    name: 'SSC',
    slug: 'ssc',
    icon: 'ClipboardCheck',
    color: '#d97706',
    subcategories: [
      {
        name: 'Staff Selection Commission',
        exams: ['SSC CGL (Tier 1 & 2)', 'SSC CHSL', 'SSC MTS', 'SSC GD Constable', 'SSC CPO SI', 'SSC Stenographer Grade C & D', 'BSSC CGL'],
      },
    ],
  },
  {
    id: 558,
    name: 'Professional Certification Courses',
    slug: 'professional-certifications',
    icon: 'BadgeCheck',
    color: '#0891b2',
    subcategories: [
      { name: 'Certifications', exams: ['IT Certificate Programs', 'SAP Logistics'] },
    ],
  },
  {
    id: 527,
    name: 'Railway',
    slug: 'railway',
    icon: 'TrainFront',
    color: '#be123c',
    subcategories: [
      { name: 'RRB & RPF', exams: ['RRB NTPC', 'RRB / RRC Group D', 'RRB ALP & Technician', 'RPF SI & Constable', 'SCRA / Railway Apprentice'] },
    ],
  },
  {
    id: 574,
    name: 'New Level 0',
    slug: 'evaluation-recruitment',
    icon: 'Layers',
    color: '#64748b',
    subcategories: [
      { name: 'Evaluation & Recruitment', exams: ['Assessment Tests 1–5', 'Aptitude & Verbal Rounds', 'ESB Teachers & Police'] },
    ],
  },
  {
    id: 742,
    name: 'PSUs & Research',
    slug: 'psus-research',
    icon: 'FlaskConical',
    color: '#2563eb',
    subcategories: [
      { name: 'ISRO, Oil, Power & Steel PSUs', exams: ['ISRO Scientist/Engineer', 'IOCL / ONGC / HPCL', 'BHEL / SAIL / Coal India', 'BSNL JTO / MT', 'DFCCIL', 'NPCIL'] },
    ],
  },
  {
    id: 534,
    name: 'Insurance',
    slug: 'insurance',
    icon: 'ShieldCheck',
    color: '#0f766e',
    subcategories: [
      { name: 'LIC, NIACL & Regulatory', exams: ['LIC AAO / ADO / Assistant', 'NIACL AO & Assistant', 'ESIC SSO / UDC', 'SEBI Grade A', 'NISM V-A & VI'] },
    ],
  },
  {
    id: 523,
    name: 'Professional Courses',
    slug: 'professional-courses',
    icon: 'Sparkles',
    color: '#7c3aed',
    subcategories: [
      { name: 'Aptitude, Tech & Skills', exams: ['Quantitative & Logical Aptitude', 'Artificial Intelligence', 'MS Office & Basics', 'Data Science & Analytics', 'Digital Marketing & SEO', 'Stock Market Trading'] },
    ],
  },
  {
    id: 541,
    name: 'IT Placement Papers',
    slug: 'it-placement-papers',
    icon: 'Code2',
    color: '#4f46e5',
    subcategories: [
      { name: 'Company Placement & Cloud', exams: ['TCS NQT & Ninja', 'Infosys / Wipro / Cognizant / Capgemini', 'Amazon / Google / IBM', 'AMCAT & eLitmus', 'AWS Solutions Architect / Developer', 'Python / Java / SQL / JS'] },
    ],
  },
  {
    id: 939,
    name: 'Driving License',
    slug: 'driving-license',
    icon: 'Car',
    color: '#0284c7',
    subcategories: [
      { name: 'RTO & International Tests', exams: ['India RTO & MPSC RTO', 'Australia DKT', 'UK DVLA', 'USA & Canada DMV / NCLEX'] },
    ],
  },
  {
    id: 533,
    name: 'Others',
    slug: 'others',
    icon: 'Compass',
    color: '#6d28d9',
    subcategories: [
      { name: 'University & Special Entrances', exams: ['IIT JAM (7 Subjects)', 'ICSI CSEET & CS Foundation', 'JMI BA LLB', 'JNU MA Entrance', 'HSEE (IIT Madras)', 'LPU NEST', 'JEXPO & DSEU CET', 'Mass Communication'] },
    ],
  },
];

export function getExamMetrics(examName: string) {
  let hash = 0;
  for (let i = 0; i < examName.length; i++) {
    hash = (hash * 31 + examName.charCodeAt(i)) % 10000;
  }
  return {
    mockTests: 15 + (hash % 35),
    practicePapers: 20 + (hash % 45),
    pypYears: ['2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018'],
    freeQuizzes: 4,
    attempts: 420 + (hash % 1800),
  };
}

export function searchCatalog(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const results: { exam: string; subCategory: string; stream: ExamStream }[] = [];
  for (const stream of EXAM_STREAMS) {
    for (const sub of stream.subcategories) {
      for (const exam of sub.exams) {
        if (
          exam.toLowerCase().includes(q) ||
          sub.name.toLowerCase().includes(q) ||
          stream.name.toLowerCase().includes(q)
        ) {
          results.push({ exam, subCategory: sub.name, stream });
          if (results.length >= 16) return results;
        }
      }
    }
  }
  return results;
}
