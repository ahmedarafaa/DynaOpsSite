import type { CtaContent } from '../../shared/ui/cta-container/cta-container.model';
import type { ProductInformationHeroContent } from './components/product-information-hero/product-information-hero.model';
import type { ProductInformationSidebarContent } from './components/product-information-sidebar/product-information-sidebar.model';

// Page chrome; the sections come per language from the route resolver.
export interface ProductInformationContent {
  hero: ProductInformationHeroContent;
  sidebar: ProductInformationSidebarContent;
  footerCta: CtaContent;
}
