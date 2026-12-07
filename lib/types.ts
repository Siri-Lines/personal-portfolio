export type Locale = "zh" | "en";
export type LocalizedText = Record<Locale, string>;
export type LocalizedList = Record<Locale, string[]>;

export interface Project {
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  period: LocalizedText;
  role: LocalizedText;
  background: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  stack: string[];
  outcomes: LocalizedList;
  links?: { label: LocalizedText; href: string }[];
}

export interface Experience {
  id: string;
  organization: LocalizedText;
  role: LocalizedText;
  period: LocalizedText;
  location?: LocalizedText;
  description: LocalizedText;
  highlights: LocalizedList;
  technologies?: string[];
}
