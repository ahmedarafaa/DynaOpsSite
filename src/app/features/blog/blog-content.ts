import { CUSTOMER_MANAGEMENT_CONTENT } from '../features/customer-management/customer-management-content';
import type { BlogContent } from './blog.model';
import type { BlogPost } from './components/blog-post-card/blog-post-card.model';

// Copy is English here; src/locale/ar/blog.json carries the Arabic under the same ids.
// The featured cover mirrors its logos in Arabic, so their folder is localized like the copy.
const dir = '/images/blog';
const localizedDir = $localize`:@@blog.imageDir:/images/blog`;

export const BLOG_CONTENT: BlogContent = {
  hero: {
    title: $localize`:@@blog.hero.title:Insights for field sales & Dynamics 365 F&O teams`,
    description: $localize`:@@blog.hero.description:Practical ideas on field execution, ERP integration and sales management from the team building DynaOps.`,
    newLabel: $localize`:@@blog.hero.new:New`,
    featured: {
      title: $localize`:@@blog.post.license-enforcement.title:Microsoft License Enforcement 2025`,
      excerpt: $localize`:@@blog.post.license-enforcement.excerpt:Microsoft License Enforcement 2025 D365FO: Learn about the revamped licensing enforcement starting with in-app warnings on September 1, 2025 and strict access blocks beginning November 1, 2025.`,
      date: '2026-10-17',
      readMinutes: 8,
      image: {
        src: `${dir}/license-enforcement-2025-bg.webp`,
        width: 1130,
        height: 600,
        logo: { src: `${localizedDir}/logos-microsoft-dynamics.svg`, width: 441, height: 65 },
      },
      href: '/blog/microsoft-license-enforcement-2025',
      isNew: true,
      author: {
        name: $localize`:@@blog.author.ahmed-arafa.name:Ahmed Arafa`,
        role: $localize`:@@blog.author.ahmed-arafa.role:CEO of DynaSystems`,
        avatar: `${dir}/author-ahmed-arafa.webp`,
      },
    },
  },
  posts: {
    pageSize: 6,
    loadMore: $localize`:@@blog.posts.loadMore:Load more`,
    posts: [
      {
        title: $localize`:@@blog.whatIsCrm.title:What Is CRM? Definition, Types, Benefits and Drawbacks`,
        excerpt: $localize`:@@blog.whatIsCrm.description:A simple guide to CRM: what it does, its types, benefits and drawbacks, how it differs from ERP and SFA, and when it is not enough on its own for a distribution company.`,
        date: '2026-12-29',
        readMinutes: 5,
        image: { src: `${localizedDir}/what-is-crm.webp`, width: 1676, height: 800 },
        href: '/blog/what-is-crm',
      },
      {
        title: $localize`:@@blog.inventorySystems.title:Periodic vs Perpetual Inventory: Comparison Table and Pros and Cons of Each System`,
        excerpt: $localize`:@@blog.inventorySystems.description:A practical guide to periodic and perpetual inventory: how each system works, its accounting entries, a worked example, and which suits distribution companies.`,
        date: '2026-12-29',
        readMinutes: 6,
        image: {
          src: `${localizedDir}/periodic-and-perpetual-inventory-systems.webp`,
          width: 1676,
          height: 800,
        },
        href: '/blog/periodic-vs-perpetual-inventory',
      },
      {
        title: $localize`:@@blog.whatIsErp.title:What Is ERP? Definition, Components and Examples from Distribution Companies`,
        excerpt: $localize`:@@blog.whatIsErp.description:A clear guide to ERP: what it means, how it works in a distribution company, its core modules and benefits, and how to choose and implement one.`,
        date: '2026-12-29',
        readMinutes: 6,
        image: { src: `${localizedDir}/what-is-erp.webp`, width: 1676, height: 800 },
        href: '/blog/what-is-erp',
      },
      {
        title: $localize`:@@blog.sfaD365.title:SFA and Microsoft Dynamics 365 Finance and Operations: Understanding the Integration`,
        excerpt: $localize`:@@blog.sfaD365.description:Learn how SFA connects with Microsoft Dynamics 365 Finance and Operations to manage field visits, orders, van sales, and collections.`,
        date: '2026-12-28',
        readMinutes: 8,
        image: {
          src: `${localizedDir}/sfa-and-microsoft-dynamics-365-finance-and-operations.webp`,
          width: 1676,
          height: 800,
        },
        href: '/blog/sfa-and-microsoft-dynamics-365-finance-and-operations',
      },
    ],
  },
  footerCta: {
    title: $localize`:@@blog.cta.title:See DynaOps in action`,
    description: $localize`:@@blog.cta.description:See how DynaOps connects your field sales operation with Microsoft Dynamics 365 Finance & Operations.`,
    button: { label: $localize`:@@blog.cta.button:Book a Demo`, href: '/demo' },
    // Figma uses the feature pages' device photo.
    image: CUSTOMER_MANAGEMENT_CONTENT.footerCta.image,
  },
};

// "Related articles" of an article: the three newest posts, leaving out the article itself.
export function latestPosts(currentHref?: string): BlogPost[] {
  return BLOG_CONTENT.posts.posts
    .filter((p) => p.href !== currentHref)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);
}
