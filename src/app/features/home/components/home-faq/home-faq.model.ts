import type { FaqItem } from '../../../../shared/ui/faq-accordion/faq-accordion.model';
import type { HomeHeadingContent } from '../home-heading/home-heading.model';

export interface HomeFaqCategory {
  id: string;
  label: string;
  items: FaqItem[];
}

export interface HomeFaqContent {
  heading: HomeHeadingContent;
  categoriesLabel: string;
  categories: HomeFaqCategory[];
}
