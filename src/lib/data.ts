import resumeData from '../data/resume_data.json';

export type Project = {
  name: string;
  slug: string;
  description: string;
  technologies: string[];
  role: string;
  dates?: string;
  location?: string;
  highlights?: string[];
  link?: string;
  selfReferencing?: boolean;
};

export type ResumeData = {
  personal_info: {
    name: string;
    phone?: string | null;
    email?: string | null;
    location: string;
    linkedin: string;
    title: string;
  };
  summary: string;
  experience: Array<{
    company: string;
    roles: Array<{
      title: string;
      dates: string;
      achievements: string[];
    }>;
  }>;
  projects: Project[];
  skills: {
    tools: string[];
    technical_skills: string[];
    soft_skills: string[];
    languages: string[];
  };
  education: {
    institution: string;
    degree: string;
    dates: string;
    coursework: string[];
  };
  certifications: string[];
};

export const data = resumeData as ResumeData;
