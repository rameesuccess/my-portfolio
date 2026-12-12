/**
 * Programming language used to build the project.
 */
export type ProjectStack = "JavaScript" | "TypeScript";

/**
 * Available project categories.
 */
export type ProjectCategory =
  | "Web Development"
  | "Mobile Application Development"
  | "UI/UX Design"
  | "Telegram Bot Development";

/**
 * Portfolio project structure.
 */
export interface Project {
  id: string;
  title: string;
  summary: string;
  stack?: ProjectStack;
  category: ProjectCategory;
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
  liveUrl?: string;
  badge?: string;
  highlights?: string[];
}
