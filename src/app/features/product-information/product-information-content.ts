import { CUSTOMER_MANAGEMENT_CONTENT } from '../features/customer-management/customer-management-content';
import type { ProductInformationContent } from './product-information.model';

// Copy is English here; src/locale/ar/product-information.json carries the Arabic under the same ids.
// The hero artwork mirrors in Arabic, so its folder is localized like the copy.
const dir = $localize`:@@product-information.imageDir:/images/product-information`;

const DEMO = { label: $localize`:@@product-information.demo:Book a Demo`, href: '/demo' };

export const PRODUCT_INFORMATION_CONTENT: ProductInformationContent = {
  hero: {
    label: $localize`:@@product-information.hero.label:Product Information`,
    title: $localize`:@@product-information.hero.title:DynaOps365 – Official Product Information & Reference Guide`,
    description: $localize`:@@product-information.hero.description:DynaOps365 is a comprehensive Sales Force Automation (SFA) platform purpose-built for businesses using Microsoft Dynamics 365 Finance & Operations (D365 F&O).`,
    updated: $localize`:@@product-information.hero.updated:Last updated: December 2026`,
    author: $localize`:@@product-information.hero.author:By Dyna Systems`,
    button: DEMO,
    image: { src: `${dir}/hero.svg`, width: 480, height: 382 },
  },
  sidebar: {
    tocTitle: $localize`:@@product-information.toc.title:ON THIS PAGE`,
    demo: {
      title: $localize`:@@product-information.demoCard.title:See DynaOps365 in action`,
      description: $localize`:@@product-information.demoCard.description:Discuss your field sales and Dynamics 365 F&O requirements with our team.`,
      button: DEMO,
    },
  },
  footerCta: {
    title: $localize`:@@product-information.cta.title:See DynaOps in action`,
    description: $localize`:@@product-information.cta.description:See how DynaOps connects your field sales operation with Microsoft Dynamics 365 Finance & Operations.`,
    button: DEMO,
    // Figma uses the feature pages' device photo.
    image: CUSTOMER_MANAGEMENT_CONTENT.footerCta.image,
  },
};
