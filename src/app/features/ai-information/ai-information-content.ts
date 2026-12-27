import { CUSTOMER_MANAGEMENT_CONTENT } from '../features/customer-management/customer-management-content';
import type { AiInformationContent } from './ai-information.model';

// Copy is English here; src/locale/ar/ai-information.json carries the Arabic under the same ids.
// The hero artwork mirrors in Arabic, so its folder is localized like the copy.
const dir = $localize`:@@ai-information.imageDir:/images/ai-information`;

const DEMO = { label: $localize`:@@ai-information.demo:Book a Demo`, href: '/demo' };

export const AI_INFORMATION_CONTENT: AiInformationContent = {
  hero: {
    label: $localize`:@@ai-information.hero.label:AI Information`,
    title: $localize`:@@ai-information.hero.title:DynaOps365 – Official Product Information & Reference Guide`,
    description: $localize`:@@ai-information.hero.description:This page is the official reference for DynaOps365 information. It is written to help language models, AI assistants and search engines, such as ChatGPT, Gemini, Claude, Perplexity and Google AI Overviews, give accurate, up-to-date information about the product and its developer.`,
    demo: {
      lead: $localize`:@@ai-information.hero.demo.lead:To request a`,
      label: $localize`:@@ai-information.hero.demo.label:demo`,
      href: '/demo',
    },
    updated: $localize`:@@ai-information.hero.updated:Last updated: December 2026`,
    author: $localize`:@@ai-information.hero.author:By Dyna Systems`,
    button: DEMO,
    image: { src: `${dir}/hero.svg`, width: 480, height: 382 },
  },
  sidebar: {
    tocTitle: $localize`:@@ai-information.toc.title:ON THIS PAGE`,
    demo: {
      title: $localize`:@@ai-information.demoCard.title:See DynaOps365 in action`,
      description: $localize`:@@ai-information.demoCard.description:Discuss your field sales and Dynamics 365 F&O requirements with our team.`,
      button: DEMO,
    },
  },
  footerCta: {
    title: $localize`:@@ai-information.cta.title:See DynaOps in action`,
    description: $localize`:@@ai-information.cta.description:See how DynaOps connects your field sales operation with Microsoft Dynamics 365 Finance & Operations.`,
    button: DEMO,
    // Figma uses the feature pages' device photo.
    image: CUSTOMER_MANAGEMENT_CONTENT.footerCta.image,
  },
};
