export type LanguageCode = 'en' | 'hi' | 'es';

export type PageRoute =
  | { page: 'home'; section?: string }
  | { page: 'exams'; streamId?: number }
  | { page: 'exam-detail'; examName: string; streamId: number }
  | { page: 'pyps' }
  | { page: 'colleges' }
  | { page: 'college-detail'; collegeId: string }
  | { page: 'plans' }
  | { page: 'calendar' }
  | { page: 'auth'; mode: 'login' | 'signup' }
  | { page: 'enquiry'; contextTitle?: string; prefillProgram?: string; prefillCollege?: string }
  | { page: 'thank-you' };

export interface ExamSubCategory {
  name: string;
  exams: string[];
}

export interface ExamStream {
  id: number;
  name: string;
  slug: string;
  icon: string;
  color: string;
  subcategories: ExamSubCategory[];
}

export interface PartnerCollege {
  id: string;
  name: string;
  shortName: string;
  logo?: string;
  city: string;
  category: string;
  programs: string[];
  accentColor: string;
  bgTint: string;
  feeSummary: string;
  entranceAccepted: string;
  row: 1 | 2;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  duration: string;
  days: number;
  badge?: string;
  features: string[];
  highlight?: boolean;
}

export interface LeadSubmission {
  id: string;
  createdAt: string;
  contextTitle: string;
  contextType: 'pyp' | 'mock-test' | 'quiz' | 'college' | 'plan' | 'counselling' | 'signup' | 'contact' | 'e-library';
  fullName: string;
  email: string;
  phone: string;
  whatsapp: string;
  state: string;
  city: string;
  board: string;
  preferredProgram: string;
  firstCollege: string;
  secondCollege: string;
  studyAbroad: string;
  referralCode?: string;
  counsellingType?: string;
  notes?: string;
}

export interface McqQuestion {
  id: number;
  subject: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ActiveModalState {
  type: 'lead-gate' | 'activation' | 'quiz' | 'video' | 'legal' | 'my-unlocked' | null;
  contextTitle?: string;
  contextType?: LeadSubmission['contextType'];
  prefillCollege?: string;
  prefillProgram?: string;
  examName?: string;
  videoTitle?: string;
  videoUrl?: string;
  legalTab?: 'Disclaimer' | 'Terms and Conditions' | 'Privacy Policy' | 'Refund Policy' | 'Sitemap';
  onUnlocked?: () => void;
}
