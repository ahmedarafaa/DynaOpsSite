import type { FaqItem } from '../../../../shared/ui/faq-accordion/faq-accordion.model';

export type BlogArticleInline =
  string | { strong: string } | { muted: string } | { link: { text: string; href: string } };

export interface BlogArticleParagraph {
  kind: 'paragraph';
  content: BlogArticleInline[];
}

export interface BlogArticleFaq {
  kind: 'faq';
  items: FaqItem[];
}

// An h3 inside a section.
export interface BlogArticleHeading {
  kind: 'heading';
  text: string;
}

// An item is plain text, or runs when it needs bold or links like a paragraph.
export interface BlogArticleList {
  kind: 'list';
  items: (string | BlogArticleInline[])[];
}

export interface BlogArticleQuote {
  kind: 'quote';
  label: string;
  text: string;
}

export interface BlogArticleTable {
  kind: 'table';
  head: string[];
  rows: BlogArticleInline[][][];
}

export interface BlogArticleImage {
  kind: 'image';
  src: string;
  alt: string;
  caption?: string;
}

export type BlogArticleBlock =
  | BlogArticleParagraph
  | BlogArticleHeading
  | BlogArticleList
  | BlogArticleQuote
  | BlogArticleTable
  | BlogArticleImage
  | BlogArticleFaq;

export interface BlogArticleSection {
  title?: string;
  blocks: BlogArticleBlock[];
}
