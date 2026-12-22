export type ProjectSize = "small" | "medium" | "wide" | "large";

export interface Project {
  slug: string;
  title: string;
  description: string;
  impact?: string[];
  category?: string;
  year?: number;
  tags: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  size?: ProjectSize;
  company?: string;
}
