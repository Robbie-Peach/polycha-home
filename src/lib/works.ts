import worksData from "@/data/works.json";

export type Work = {
  slug: string;
  title: string;
  description: string;
  cover: string;
  video?: string;
  kind?: "video" | "skill";
  eyebrow?: string;
  featured?: boolean;
  date?: string;
  format?: string;
  version?: string;
  tools?: string[];
  sourceFolder?: string;
  links?: {
    label: string;
    href: string;
    primary?: boolean;
  }[];
  highlights?: {
    title: string;
    description: string;
  }[];
  workflowDiagram?: {
    title: string;
    description: string;
  }[];
  process?: {
    title: string;
    description: string;
  }[];
  storyboards?: {
    title: string;
    image: string;
    description: string;
  }[];
};

export const works = worksData as Work[];

export function getFeaturedWork() {
  return works.find((work) => work.featured) ?? works[0];
}

export function getWorkBySlug(slug: string) {
  return works.find((work) => work.slug === slug);
}
