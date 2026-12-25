import type {
  EngineeringNote,
  PortfolioContent,
  PortfolioExperience,
  PortfolioProject,
  PortfolioSkillGroup,
} from "./content-types";

export interface ProjectArchiveFilters {
  category?: string;
  technology?: string;
  query?: string;
}

export interface ProjectArchiveReadModel {
  items: PortfolioProject[];
  categories: string[];
  technologies: { name: string; count: number }[];
  totalCount: number;
  hasActiveFilters: boolean;
}

export interface SkillEntryProjection {
  name: string;
  matchedProjects: { title: string; slug: string }[];
}

export interface SkillGroupProjection {
  title: string;
  description: string;
  order: number;
  entries: SkillEntryProjection[];
}

export interface NoteListItemProjection extends EngineeringNote {
  readingMinutes: number;
  formattedDate: string;
}

export interface NotesArchiveReadModel {
  items: NoteListItemProjection[];
  topics: string[];
  totalCount: number;
  hasActiveFilter: boolean;
}

export interface HomeReadModel {
  featuredProject: PortfolioProject | null;
  secondaryProjects: PortfolioProject[];
  skillMatrix: SkillGroupProjection[];
  experiences: PortfolioExperience[];
  recentNotes: NoteListItemProjection[];
  counts: {
    projects: number;
    skillGroups: number;
    experiences: number;
    notes: number;
  };
}

const normalizeToken = (value: string): string =>
  value.trim().toLowerCase().replace(/\s+/g, " ");

const matchesSkillToken = (skillName: string, technologyName: string): boolean => {
  const skill = normalizeToken(skillName);
  const tech = normalizeToken(technologyName);
  if (!skill || !tech) return false;
  if (tech === skill || tech.startsWith(`${skill} `) || tech.includes(skill)) return true;

  // Match compound skill labels such as "HTML & CSS" or "Git & GitHub".
  const parts = skill.split(/\s*(?:&|\/|,)\s*/).filter((part) => part.length >= 2);
  return parts.some((part) => tech === part || tech.startsWith(`${part} `) || tech.includes(part));
};

export const estimateReadingMinutes = (paragraphs: readonly string[]): number => {
  const words = paragraphs
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
};

export const formatIsoDate = (isoDate: string): string => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month, day));
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
};

export const projectSkillMatrix = (
  skillGroups: readonly PortfolioSkillGroup[],
  projects: readonly PortfolioProject[],
): SkillGroupProjection[] =>
  [...skillGroups]
    .sort((a, b) => a.order - b.order)
    .map((group) => ({
      title: group.title,
      description: group.description,
      order: group.order,
      entries: group.skills.map((skill) => ({
        name: skill,
        matchedProjects: projects
          .filter((project) => project.technologies.some((tech) => matchesSkillToken(skill, tech)))
          .map((project) => ({ title: project.title, slug: project.slug })),
      })),
    }));

export const projectArchiveReadModel = (
  projects: readonly PortfolioProject[],
  filters: ProjectArchiveFilters = {},
): ProjectArchiveReadModel => {
  const sorted = [...projects].sort((a, b) => a.order - b.order);

  const categories = Array.from(new Set(sorted.map((project) => project.category))).sort((a, b) =>
    a.localeCompare(b),
  );

  const techCounts = new Map<string, number>();
  for (const project of sorted) {
    for (const tech of project.technologies) {
      techCounts.set(tech, (techCounts.get(tech) ?? 0) + 1);
    }
  }
  const technologies = Array.from(techCounts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const categoryFilter = filters.category ? normalizeToken(filters.category) : "";
  const techFilter = filters.technology ? normalizeToken(filters.technology) : "";
  const queryFilter = filters.query ? normalizeToken(filters.query) : "";

  const items = sorted.filter((project) => {
    if (categoryFilter && normalizeToken(project.category) !== categoryFilter) {
      return false;
    }
    if (techFilter && !project.technologies.some((tech) => normalizeToken(tech) === techFilter)) {
      return false;
    }
    if (queryFilter) {
      const haystack = normalizeToken(
        [
          project.title,
          project.category,
          project.description,
          project.role ?? "",
          ...project.technologies,
        ].join(" "),
      );
      if (!haystack.includes(queryFilter)) return false;
    }
    return true;
  });

  return {
    items,
    categories,
    technologies,
    totalCount: sorted.length,
    hasActiveFilters: Boolean(categoryFilter || techFilter || queryFilter),
  };
};

export const projectNotesReadModel = (
  notes: readonly EngineeringNote[],
  topicFilter?: string,
): NotesArchiveReadModel => {
  const sorted: NoteListItemProjection[] = [...notes]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.order - b.order)
    .map((note) => ({
      ...note,
      readingMinutes: estimateReadingMinutes(note.body),
      formattedDate: formatIsoDate(note.publishedAt),
    }));

  const topics = Array.from(new Set(sorted.flatMap((note) => note.topics))).sort((a, b) =>
    a.localeCompare(b),
  );

  const normalizedTopic = topicFilter ? normalizeToken(topicFilter) : "";
  const items = normalizedTopic
    ? sorted.filter((note) => note.topics.some((topic) => normalizeToken(topic) === normalizedTopic))
    : sorted;

  return {
    items,
    topics,
    totalCount: sorted.length,
    hasActiveFilter: Boolean(normalizedTopic),
  };
};

export const projectHomeReadModel = (content: PortfolioContent): HomeReadModel => {
  const sortedProjects = [...content.projects].sort((a, b) => a.order - b.order);
  const featuredProject =
    sortedProjects.find((project) => project.featured) ?? sortedProjects[0] ?? null;
  const secondaryProjects = featuredProject
    ? sortedProjects.filter((project) => project.slug !== featuredProject.slug)
    : [];

  const notesReadModel = projectNotesReadModel(content.notes);

  return {
    featuredProject,
    secondaryProjects,
    skillMatrix: projectSkillMatrix(content.skillGroups, sortedProjects),
    experiences: [...content.experiences].sort((a, b) => a.order - b.order),
    recentNotes: notesReadModel.items.slice(0, 4),
    counts: {
      projects: sortedProjects.length,
      skillGroups: content.skillGroups.length,
      experiences: content.experiences.length,
      notes: notesReadModel.totalCount,
    },
  };
};

export const findProjectBySlug = (
  projects: readonly PortfolioProject[],
  slug: string | undefined,
): { project: PortfolioProject | null; previous: PortfolioProject | null; next: PortfolioProject | null } => {
  if (!slug) return { project: null, previous: null, next: null };
  const sorted = [...projects].sort((a, b) => a.order - b.order);
  const index = sorted.findIndex((item) => item.slug === slug);
  if (index === -1) return { project: null, previous: null, next: null };
  return {
    project: sorted[index],
    previous: index > 0 ? sorted[index - 1] : null,
    next: index < sorted.length - 1 ? sorted[index + 1] : null,
  };
};

export const findNoteBySlug = (
  notes: readonly EngineeringNote[],
  slug: string | undefined,
): NoteListItemProjection | null => {
  if (!slug) return null;
  const model = projectNotesReadModel(notes);
  return model.items.find((item) => item.slug === slug) ?? null;
};
