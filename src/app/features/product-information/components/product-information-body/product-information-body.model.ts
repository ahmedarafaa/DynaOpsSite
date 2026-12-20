import type { ProductInformationFaqItem } from '../product-information-faq/product-information-faq.model';

// A link inside the copy: site routes start with "/", anything else opens in a new tab.
export interface ProductInformationLink {
  label: string;
  href: string;
}

export type ProductInformationListItem = string | ProductInformationLink;

export interface ProductInformationTableRow {
  label: string;
  value: string;
  href?: string;
}

export interface ProductInformationOffice {
  title: string;
  address: string;
  // Google Maps link for the office.
  href: string;
}

export type ProductInformationBlock =
  // `lang` marks an English paragraph inside the Arabic page, so it reads left to right.
  | { kind: 'paragraph'; text: string; lang?: 'en' }
  // Small grey line, e.g. the English name under an Arabic heading or the closing "last updated" line.
  | { kind: 'note'; text: string }
  | { kind: 'subheading'; text: string }
  | { kind: 'topic'; text: string }
  | { kind: 'list'; items: ProductInformationListItem[] }
  | { kind: 'table'; head: [string, string]; rows: ProductInformationTableRow[] }
  | { kind: 'faq'; items: ProductInformationFaqItem[] }
  | { kind: 'offices'; items: ProductInformationOffice[] };

// `id` is the anchor the sidebar links to; `nav` is its shorter sidebar label.
export interface ProductInformationSection {
  id: string;
  nav: string;
  title: string;
  blocks: ProductInformationBlock[];
}
