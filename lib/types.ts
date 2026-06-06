export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  href?: string;
  repo?: string;
  npm?: string;
  links?: { label: string; href: string }[];
  featured?: boolean;
  status: 'highlighted' | 'past';
  period?: string;
  caseStudy?: boolean;
};

export type OssContribution = {
  name: string;
  href: string;
  description: string;
};

export type Paper = {
  title: string;
  href: string;
  note?: string;
};

export type ReadingGroup = {
  topic: string;
  papers: Paper[];
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location?: string;
  href?: string;
  summary?: string;
};

export type Education = {
  school: string;
  degree: string;
  period: string;
};

export type PostFrontmatter = {
  title: string;
  date: string; // YYYY-MM-DD
  summary?: string;
  tags?: string[];
  draft?: boolean;
};

export type PostMeta = PostFrontmatter & {
  slug: string;
  readingTime: string; // e.g. "5 min read"
};

export type Social = {
  label: 'GitHub' | 'LinkedIn' | 'Email';
  href: string;
};
