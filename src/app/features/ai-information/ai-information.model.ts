import type { CtaContent } from '../../shared/ui/cta-container/cta-container.model';
import type { AiInformationHeroContent } from './components/ai-information-hero/ai-information-hero.model';
import type { AiInformationSidebarContent } from './components/ai-information-sidebar/ai-information-sidebar.model';

// Page chrome; the sections come per language from the route resolver.
export interface AiInformationContent {
  hero: AiInformationHeroContent;
  sidebar: AiInformationSidebarContent;
  footerCta: CtaContent;
}
