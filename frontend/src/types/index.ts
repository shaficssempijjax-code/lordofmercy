export interface User {
  id: string;
  email: string;
  name: string;
  role: 'SUPER_ADMIN' | 'ADMIN';
  isActive: boolean;
  createdAt: string;
}

export interface SchoolInfo {
  id: string;
  name: string;
  motto: string;
  description: string | null;
  logo: string | null;
  favicon: string | null;
  address: string;
  city: string;
  country: string;
  phone1: string;
  phone2: string | null;
  email1: string;
  email2: string | null;
  facebook: string | null;
  twitter: string | null;
  instagram: string | null;
  youtube: string | null;
  weekdayHours: string;
  saturdayHours: string;
  studentsCount: string;
  teachersCount: string;
  yearsCount: string;
  passRate: string;
  createdAt: string;
  updatedAt: string;
}

export interface HeroSection {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  backgroundImage: string | null;
  ctaPrimary: string;
  ctaSecondary: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AboutSection {
  id: string;
  title: string;
  subtitle: string;
  mission: string;
  vision: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Program {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  image: string | null;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  category: 'CLASSROOM' | 'STAFF' | 'STEM' | 'ARTS' | 'ACTIVITIES' | 'SPORTS';
  image: string;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  image: string | null;
  rating: number;
  order: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Admission {
  id: string;
  title: string;
  subtitle: string;
  steps: string[];
  helpText: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Application {
  id: string;
  parentName: string;
  email: string;
  phone: string;
  childName: string;
  childAge: number;
  grade: string;
  message: string | null;
  status: 'PENDING' | 'REVIEWING' | 'ACCEPTED' | 'REJECTED';
  createdAt: string;
  updatedAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  users: number;
  applications: {
    total: number;
    pending: number;
  };
  messages: {
    total: number;
    unread: number;
  };
  subscribers: {
    total: number;
    active: number;
  };
  programs: number;
  galleryImages: number;
  testimonials: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}
