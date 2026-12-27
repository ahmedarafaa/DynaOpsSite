import type { AiInformationFaqItem } from '../ai-information-faq/ai-information-faq.model';

// A link inside the copy: site routes start with "/", anything else opens in a new tab.
export interface AiInformationLink {
  label: string;
  href: string;
}

export type AiInformationListItem = string | AiInformationLink;

export interface AiInformationTableRow {
  label: string;
  value: string;
  href?: string;
}

export interface AiInformationOffice {
  title: string;
  address: string;
  // Google Maps link for the office.
  href: string;
}

export type AiInformationBlock =
  // `lang` marks an English paragraph inside the Arabic page, so it reads left to right.
  | { kind: 'paragraph'; text: string; lang?: 'en' }
  // Small grey line, e.g. the English name under an Arabic heading or the closing "last updated" line.
  | { kind: 'note'; text: string }
  | { kind: 'subheading'; text: string }
  | { kind: 'topic'; text: string }
  | { kind: 'list'; items: AiInformationListItem[] }
  | { kind: 'table'; head: [string, string]; rows: AiInformationTableRow[] }
  | { kind: 'faq'; items: AiInformationFaqItem[] }
  | { kind: 'offices'; items: AiInformationOffice[] };

// `id` is the anchor the sidebar links to; `nav` is its shorter sidebar label.
export interface AiInformationSection {
  id: string;
  nav: string;
  title: string;
  blocks: AiInformationBlock[];
}
