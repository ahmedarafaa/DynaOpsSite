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

export interface BlogArticleList {
  kind: 'list';
  items: string[];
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
  | BlogArticleList
  | BlogArticleQuote
  | BlogArticleTable
  | BlogArticleImage
  | BlogArticleFaq;

export interface BlogArticleSection {
  title?: string;
  blocks: BlogArticleBlock[];
}
