import type { MegaPanelItem } from '../../shared/ui/mega-panel/mega-panel.model';
import { HEADER_CONTENT } from '../header/header-content';
import type { FooterLink, FooterContent } from './footer.model';

// Public contact points. The phone and WhatsApp icons appear once a number (E.164) is set.
const CONTACT = {
  linkedin: 'https://www.linkedin.com/company/dyna-system/',
  email: 'dyna@dyna-systems.com',
  phone: '+201558240154',
  whatsapp: '+201558240154',
};

function pick(items: MegaPanelItem[], ids: readonly string[]): FooterLink[] {
  return ids.flatMap((id) => {
    const item = items.find((candidate) => candidate.id === id);
    return item?.href ? [{ label: item.title, href: item.href }] : [];
  });
}

function tab(id: string): FooterLink {
  const item = HEADER_CONTENT.tabs.find((candidate) => candidate.id === id);
  return { label: item?.label ?? id, href: item?.href ?? `/${id}` };
}

const FEATURES_PANEL = HEADER_CONTENT.panels['features'];
// The header shows DynaOps365 AI as a featured card; the footer lists it with the other features.
const FEATURES = [
  ...FEATURES_PANEL.items,
  ...(FEATURES_PANEL.featured ? [FEATURES_PANEL.featured] : []),
];
const INDUSTRIES = HEADER_CONTENT.panels['industries'].items;

// Labels and routes come from the header so the two menus cannot drift apart.
export const FOOTER_CONTENT: FooterContent = {
  logoAlt: HEADER_CONTENT.logoAlt,
  columns: {
    features: {
      title: tab('features').label,
      lists: [
        pick(FEATURES, [
          'customer-management',
          'workflow-approvals',
          'gps-tracking',
          'commission-management',
          'van-sales',
          'sales-order-management',
          'dashboards-analytics',
          'inventory-visibility',
        ]),
        pick(FEATURES, [
          'sales-targets-kpis',
          'collections-management',
          'crm-activity-management',
          'visit-planning',
          'route-optimization',
          'trade-promotions',
          'offline-mode',
          'dynaops365-ai',
        ]),
      ],
    },
    industries: {
      title: tab('industries').label,
      lists: [
        pick(INDUSTRIES, [
          'fmcg',
          'food-beverage',
          'wholesale-distribution',
          'retail-distribution',
          'manufacturing',
          'pharmaceuticals',
          'consumer-goods',
          'building-materials',
          'industrial-supplies',
        ]),
      ],
    },
    company: {
      title: $localize`:@@footer.company:Company`,
      lists: [
        [
          tab('integration'),
          tab('about'),
          tab('blog'),
          {
            label: $localize`:@@footer.contact:Contact us`,
            href: HEADER_CONTENT.cta.href,
          },
        ],
      ],
    },
  },
  social: [
    {
      id: 'linkedin',
      icon: '/icons/shared/linkedin-01-brand.svg',
      label: $localize`:@@footer.social.linkedin:LinkedIn`,
      href: CONTACT.linkedin,
      external: true,
    },
    {
      id: 'email',
      icon: '/icons/shared/mail-01-brand.svg',
      label: $localize`:@@footer.social.email:Email`,
      href: `mailto:${CONTACT.email}`,
    },
    {
      id: 'whatsapp',
      icon: '/icons/shared/whatsapp-brand.svg',
      label: $localize`:@@footer.social.whatsapp:WhatsApp`,
      href: CONTACT.whatsapp && `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}`,
      external: true,
    },
    {
      id: 'phone',
      icon: '/icons/shared/call-02-brand.svg',
      label: $localize`:@@footer.social.phone:Call us`,
      href: CONTACT.phone && `tel:${CONTACT.phone}`,
    },
  ].filter((item) => item.href),
  locations: [
    {
      id: 'eg',
      flag: '/icons/shared/flag-eg.svg',
      address: $localize`:@@footer.location.eg:3 Abou Dawoud Al Zaheri, Al Nadi Al Ahli, Nasr City, Cairo, Unit 528.`,
      href: 'https://maps.app.goo.gl/dh2SXkzQZsoUYwga7',
    },
    {
      id: 'ae',
      flag: '/icons/shared/flag-ae.svg',
      address: $localize`:@@footer.location.ae:Office 103-73, RISEHUB - 103, Dubai Investment Park Second (DIP 2), Dubai, United Arab Emirates.`,
      href: 'https://maps.app.goo.gl/LRhAp1G1Agfm4uhx5',
    },
  ],
  tagline: $localize`:@@footer.tagline:Dynamics 365 Ops, In your hands`,
  copyright: (year) =>
    $localize`:@@footer.copyright:© ${year}:year: DynaOps365. All rights reserved.`,
};
