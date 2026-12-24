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

export type ExperienceRole = {
  title: string;
  dates: string;
  summary?: string;
  achievements: string[];
};

export type ExperienceStint = {
  dateRange: string;
  roles: ExperienceRole[];
};

export type ExperienceCompany = {
  company: string;
  slug: string;
  location?: string;
  roles: ExperienceRole[];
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
  experience: ExperienceCompany[];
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
    programUrl?: string;
    programSummary?: string;
    relatedProjectSlug?: string;
    coursework: string[];
  };
  certifications: Array<{
    name: string;
    issuer: string;
    date?: string;
    credentialUrl?: string;
  }>;
};

export const data = resumeData as ResumeData;

const MONTHS: Record<string, number> = {
  january: 0,
  jan: 0,
  february: 1,
  feb: 1,
  march: 2,
  mar: 2,
  april: 3,
  apr: 3,
  may: 4,
  june: 5,
  jun: 5,
  july: 6,
  jul: 6,
  august: 7,
  aug: 7,
  september: 8,
  sep: 8,
  sept: 8,
  october: 9,
  oct: 9,
  november: 10,
  nov: 10,
  december: 11,
  dec: 11,
};

type ParsedRole = {
  role: ExperienceRole;
  start: number;
  end: number;
  startLabel: string;
  endLabel: string;
};

function parseMonthLabel(label: string, now: Date): number | null {
  const normalized = label.trim().toLowerCase();

  if (normalized === 'present' || normalized === 'current') {
    return now.getFullYear() * 12 + now.getMonth();
  }

  const match = normalized.match(/^([a-z]+)\s+(\d{4})$/);
  if (!match) return null;

  const month = MONTHS[match[1]];
  if (month === undefined) return null;

  return Number(match[2]) * 12 + month;
}

function parseRoleRange(role: ExperienceRole, now: Date): ParsedRole | null {
  const parts = role.dates.split(/\s+[-–—]\s+/);
  if (parts.length !== 2) return null;

  const startLabel = parts[0].trim();
  const endLabel = parts[1].trim();
  const start = parseMonthLabel(startLabel, now);
  const end = parseMonthLabel(endLabel, now);

  if (start === null || end === null || start > end) return null;

  return { role, start, end, startLabel, endLabel };
}

function getFallbackCompanyDateRange(company: ExperienceCompany): string {
  if (company.roles.length === 0) return '';

  const newestRole = company.roles[0];
  const oldestRole = company.roles[company.roles.length - 1];
  const start = oldestRole.dates.split(' - ')[0]?.trim() ?? '';
  const end = newestRole.dates.split(' - ').slice(-1)[0]?.trim() ?? '';

  return start && end ? `${start} - ${end}` : newestRole.dates;
}

export function getCompanyStints(company: ExperienceCompany): ExperienceStint[] {
  if (company.roles.length === 0) return [];

  const now = new Date();
  const parsedRoles = company.roles.map((role) => parseRoleRange(role, now));

  if (parsedRoles.some((parsed) => parsed === null)) {
    return [
      {
        dateRange: getFallbackCompanyDateRange(company),
        roles: company.roles,
      },
    ];
  }

  const sortedRoles = (parsedRoles as ParsedRole[])
    .slice()
    .sort((a, b) => a.start - b.start || a.end - b.end);

  const groupedRoles: Array<{
    start: number;
    end: number;
    startLabel: string;
    endLabel: string;
    roles: ExperienceRole[];
  }> = [];

  for (const parsedRole of sortedRoles) {
    const currentGroup = groupedRoles[groupedRoles.length - 1];

    if (currentGroup && parsedRole.start <= currentGroup.end + 1) {
      if (parsedRole.end > currentGroup.end) {
        currentGroup.end = parsedRole.end;
        currentGroup.endLabel = parsedRole.endLabel;
      }
      currentGroup.roles.push(parsedRole.role);
    } else {
      groupedRoles.push({
        start: parsedRole.start,
        end: parsedRole.end,
        startLabel: parsedRole.startLabel,
        endLabel: parsedRole.endLabel,
        roles: [parsedRole.role],
      });
    }
  }

  return groupedRoles.reverse().map((group) => ({
    dateRange: `${group.startLabel} - ${group.endLabel}`,
    roles: [...group.roles].reverse(),
  }));
}

export function getCompanyDateRange(company: ExperienceCompany): string {
  return getCompanyStints(company)
    .map((stint) => stint.dateRange)
    .filter(Boolean)
    .join(' · ');
}

function normalizeCompanyKey(value: string): string {
  return value
    .toLowerCase()
    .replace(/\b(llc|inc|corp|corporation|co)\b/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function getProjectCompanyName(project: Project): string {
  return project.role.split('@').slice(1).join('@').trim();
}

export function getProjectsForCompany(companyName: string): Project[] {
  const companyKey = normalizeCompanyKey(companyName);
  if (!companyKey) return [];

  return data.projects.filter(
    (project) => normalizeCompanyKey(getProjectCompanyName(project)) === companyKey
  );
}

export function getCompanyForProject(project: Project): ExperienceCompany | undefined {
  const projectCompanyKey = normalizeCompanyKey(getProjectCompanyName(project));
  if (!projectCompanyKey) return undefined;

  return data.experience.find(
    (company) => normalizeCompanyKey(company.company) === projectCompanyKey
  );
}
