import resumeData from '../../assets/resume_data.json';

export type Project = {
  name: string;
  description: string;
  technologies: string[];
  role: string;
  link?: string;
};

export type ResumeData = {
  personal_info: {
    name: string;
<<<<<<< HEAD
    phone: string;
    email: string;
=======
    phone?: string | null;
    email?: string | null;
>>>>>>> 01f25fb0137d7a4122c8bb684bb883a42f829415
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
