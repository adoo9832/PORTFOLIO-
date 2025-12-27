
export interface VideoProject {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  videoUrl: string;
  retention: string;
  description: string;
  dateCreated: number;
}

// Fix: Defined Service interface to resolve the import error in constants.tsx
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface SiteSettings {
  name: string;
  heroTitle: string;
  heroSubtitle: string;
  email: string;
  socials: {
    twitter: string;
    youtube: string;
    instagram: string;
  };
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}