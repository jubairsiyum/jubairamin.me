import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { profile, DOMAIN_META } from "@/content/profile";
import { skillGroups } from "@/content/stack";
import { experiences } from "@/content/experience";
import { projects } from "@/content/projects";
import type {
  BlogPost,
  DomainCategory,
  Experience,
  Profile,
  Project,
  SkillGroup,
  TilNote,
  TilResource,
} from "@/content/types";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const TIL_DIR = path.join(process.cwd(), "content", "til");

function estimateReadTime(content: string): string {
  const words = content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#>*_`[\]()-]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 220));
  return `${minutes} min read`;
}

export function getProfile(): Profile {
  return profile;
}

export function getDomainMeta() {
  return DOMAIN_META;
}

export function getSkillGroups(): SkillGroup[] {
  return skillGroups;
}

export function getExperiences(): Experience[] {
  return experiences;
}

export function getWorkExperiences(): Experience[] {
  return experiences.filter((e) => e.type === "work");
}

export function getLeadershipExperiences(): Experience[] {
  return experiences.filter((e) => e.type === "leadership");
}

export function getProjects(): Project[] {
  return projects;
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectsByCategory(category: DomainCategory | "all"): Project[] {
  if (category === "all") return projects;
  return projects.filter(
    (p) =>
      p.category === category ||
      (p.secondaryCategories && p.secondaryCategories.includes(category))
  );
}

export function getAdjacentProjects(slug: string): {
  prev: Project | null;
  next: Project | null;
} {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? projects[idx - 1] : null,
    next: idx < projects.length - 1 ? projects[idx + 1] : null,
  };
}

export function getBlogPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".md"));

  const posts: BlogPost[] = files
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
      const { data, content } = matter(raw);

      return {
        slug,
        title: String(data.title || slug),
        description: String(data.description || ""),
        date: String(data.date || new Date().toISOString()),
        updatedAt: data.updatedAt ? String(data.updatedAt) : undefined,
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        category: (data.category as DomainCategory) || "full-stack",
        featured: Boolean(data.featured),
        isPublished: data.isPublished !== false,
        readTime: estimateReadTime(content),
        canonicalLink: data.canonicalLink ? String(data.canonicalLink) : undefined,
        coverImage: data.coverImage
          ? {
              src: String(data.coverImage),
              alt: String(data.coverAlt || data.title || ""),
            }
          : undefined,
        author: {
          name: profile.fullName,
          role: `${profile.role} at ${profile.company}`,
          avatar: profile.profileImage.src,
          twitterUrl: "https://x.com/jubair_siyum",
        },
        content,
      };
    })
    .filter((post) => post.isPublished)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return posts;
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getBlogPosts().find((p) => p.slug === slug);
}

export function getTilNotes(): TilNote[] {
  if (!fs.existsSync(TIL_DIR)) return [];
  const files = fs.readdirSync(TIL_DIR).filter((f) => f.endsWith(".md"));

  const notes: TilNote[] = files
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(TIL_DIR, file), "utf8");
      const { data, content } = matter(raw);

      const codeExample =
        data.codeSnippet && String(data.codeSnippet).trim()
          ? {
              code: String(data.codeSnippet).trim(),
              language: String(data.codeLanguage || "text"),
              filename: data.codeFilename ? String(data.codeFilename) : undefined,
            }
          : undefined;

      const resources: TilResource[] = Array.isArray(data.resources)
        ? data.resources
            .filter((r): r is { title: string; url: string } => Boolean(r?.title && r?.url))
            .map((r) => ({ title: String(r.title), url: String(r.url) }))
        : [];

      return {
        slug,
        title: String(data.title || slug),
        summary: String(data.summary || ""),
        category: String(data.category || "other"),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        difficulty:
          data.difficulty === "beginner" || data.difficulty === "advanced"
            ? data.difficulty
            : "intermediate",
        date: String(data.date || new Date().toISOString()),
        featured: Boolean(data.featured),
        isPublished: data.isPublished !== false,
        content,
        codeExample,
        resources,
      };
    })
    .filter((note) => note.isPublished)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return notes;
}

export function getTilNoteBySlug(slug: string): TilNote | undefined {
  return getTilNotes().find((n) => n.slug === slug);
}
