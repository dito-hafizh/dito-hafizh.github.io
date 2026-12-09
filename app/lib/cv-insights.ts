import { EDUCATIONS, ME, PROJECTS, PUBLICATIONS, WORKS } from '@/data';
import { CERTIFICATIONS } from '@/data/certification';
import type { Work, WorkPosition } from '@/types';

export type ExperienceCategory =
  | 'All'
  | 'Leadership'
  | 'Architecture'
  | 'Backend & Cloud'
  | 'Mobile & Web';

export const EXPERIENCE_CATEGORIES: ExperienceCategory[] = [
  'All',
  'Leadership',
  'Architecture',
  'Backend & Cloud',
  'Mobile & Web',
];

export type FlattenedExperience = {
  id: string;
  company: string;
  city?: string;
  country: string;
  link?: string;
  position: WorkPosition;
  categories: Exclude<ExperienceCategory, 'All'>[];
  inferredTags: string[];
};

const TECH_TAG_PATTERNS: Array<{ label: string; pattern: RegExp }> = [
  { label: 'Golang', pattern: /\bgolang\b/i },
  { label: 'Elixir', pattern: /\belixir\b/i },
  { label: 'Flutter', pattern: /\bflutter\b/i },
  { label: 'Angular', pattern: /\bangular\b/i },
  { label: 'GCP', pattern: /\bgcp\b/i },
  { label: 'PHP', pattern: /\bphp\b/i },
  { label: 'CodeIgniter', pattern: /\bcodeigniter\b/i },
  { label: 'Middleware', pattern: /\bmiddleware\b/i },
  { label: 'Interface Servers', pattern: /\binterface servers?\b/i },
  { label: 'Integrations', pattern: /\bintegrations?\b/i },
  { label: 'System Architecture', pattern: /\barchitect/i },
  { label: 'Real-Time', pattern: /\breal-time\b/i },
  { label: 'E-Commerce', pattern: /\be-commerce\b/i },
];

export function inferPositionTags(position: WorkPosition): string[] {
  const haystack = `${position.position} ${position.description}`;
  const tags: string[] = [];

  for (const { label, pattern } of TECH_TAG_PATTERNS) {
    if (pattern.test(haystack) && !tags.includes(label)) {
      tags.push(label);
    }
  }

  return tags;
}

export function inferPositionCategories(
  position: WorkPosition
): Exclude<ExperienceCategory, 'All'>[] {
  const haystack = `${position.position} ${position.description}`;
  const categories = new Set<Exclude<ExperienceCategory, 'All'>>();

  if (/\b(lead|leading|overseeing|spearheaded|roadmap)\b/i.test(haystack)) {
    categories.add('Leadership');
  }

  if (
    /\b(architect|architected|architectures|design patterns|tech stacks|specifications)\b/i.test(
      haystack
    )
  ) {
    categories.add('Architecture');
  }

  if (
    /\b(golang|elixir|gcp|cloud|backend|backends|middleware|servers|integrations)\b/i.test(
      haystack
    )
  ) {
    categories.add('Backend & Cloud');
  }

  if (
    /\b(flutter|angular|mobile|frontend|full[- ]stack|php|codeigniter|e-commerce|web)\b/i.test(
      haystack
    )
  ) {
    categories.add('Mobile & Web');
  }

  if (categories.size === 0) {
    categories.add('Backend & Cloud');
  }

  return Array.from(categories);
}

export function getFlattenedExperiences(): FlattenedExperience[] {
  const entries: FlattenedExperience[] = [];

  WORKS.forEach((work: Work, workIndex: number) => {
    work.positions.forEach((position: WorkPosition, posIndex: number) => {
      entries.push({
        id: `${workIndex}-${posIndex}-${work.company}-${position.position}`,
        company: work.company,
        city: work.city,
        country: work.country,
        link: work.link,
        position,
        categories: inferPositionCategories(position),
        inferredTags: inferPositionTags(position),
      });
    });
  });

  return entries;
}

export function getLocationLabel(city?: string, country?: string): string {
  return [city, country].filter(Boolean).join(', ');
}

export function getWhatsAppUrl(message: string): string {
  const digits = ME.phone.replace(/[^\d]/g, '');
  const encoded = encodeURIComponent(message.trim());
  return encoded
    ? `https://wa.me/${digits}?text=${encoded}`
    : `https://wa.me/${digits}`;
}

export function getMailtoUrl(subject: string, body: string): string {
  const params = new URLSearchParams();
  if (subject.trim()) params.set('subject', subject.trim());
  if (body.trim()) params.set('body', body.trim());
  const query = params.toString();
  return query ? `mailto:${ME.email}?${query}` : `mailto:${ME.email}`;
}

export type AskCvPrompt = {
  id: string;
  label: string;
  answer: string;
};

export function getAskCvPrompts(): AskCvPrompt[] {
  const currentWork = WORKS[0];
  const currentPosition = currentWork?.positions[0];
  const projectStacks = Array.from(
    new Set(PROJECTS.flatMap((project) => project.stacks))
  );

  const leadershipRoles = WORKS.flatMap((work) =>
    work.positions
      .filter((pos) => /\b(lead|architect)\b/i.test(pos.position))
      .map(
        (pos) =>
          `${pos.position} at ${work.company} (${pos.startDate} – ${pos.endDate})`
      )
  );

  const projectSummaries = PROJECTS.map(
    (project) =>
      `${project.name} (${project.stacks.join(', ')}): ${project.description}`
  ).join(' ');

  const educationSummaries = EDUCATIONS.map(
    (edu) =>
      `${edu.degree} at ${edu.school} (${edu.startDate} – ${edu.endDate})`
  ).join('; ');

  const publicationSummary = PUBLICATIONS[0]
    ? `Published "${PUBLICATIONS[0].title}" with ${PUBLICATIONS[0].publisher} (${PUBLICATIONS[0].date}).`
    : '';

  const certificationSummary = CERTIFICATIONS[0]
    ? `Holds ${CERTIFICATIONS[0].name} issued by ${CERTIFICATIONS[0].issuer} (${CERTIFICATIONS[0].startDate} – ${CERTIFICATIONS[0].endDate}).`
    : '';

  return [
    {
      id: 'stack',
      label: 'Core tech stack?',
      answer: `${ME.name} combines native mobile development (Kotlin/Java) and cross-platform Flutter with scalable backend systems in Golang and Elixir on GCP and AWS. Across projects and production roles, he has also shipped with ${projectStacks.join(', ')}, Angular, and PHP (CodeIgniter).`,
    },
    {
      id: 'leadership',
      label: 'Leadership & impact?',
      answer: `${ME.name} currently serves as ${currentPosition?.position} at ${currentWork?.company} (${currentPosition?.startDate} – ${currentPosition?.endDate}), ${currentPosition?.description.charAt(0).toLowerCase()}${currentPosition?.description.slice(1)} Leadership track includes: ${leadershipRoles.join('; ')}.`,
    },
    {
      id: 'projects',
      label: 'Featured projects?',
      answer: projectSummaries,
    },
    {
      id: 'education',
      label: 'Education & research?',
      answer: `${educationSummaries}. ${publicationSummary} ${certificationSummary}`.trim(),
    },
  ];
}
