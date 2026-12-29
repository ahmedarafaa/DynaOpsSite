import type { FaqItem } from '../../../shared/ui/faq-accordion/faq-accordion.model';
import { BLOG_CONTENT } from '../blog-content';
import type { BlogArticlePageContent } from '../components/blog-article-page/blog-article-page.model';

// Copy is English here; src/locale/ar/blog.json carries the Arabic under the same ids.
// Title, summary, date and cover come from this post's Blog page card so the two stay in sync.
const href = '/blog/what-is-crm';
const post = BLOG_CONTENT.posts.posts.find((p) => p.href === href)!;

const FAQ_ITEMS: FaqItem[] = [
  {
    question: $localize`:@@blog.whatIsCrm.faq.q1:What is a CRM system?`,
    answer: $localize`:@@blog.whatIsCrm.faq.a1:CRM is a system for managing customer relationships: their data, communication, sales opportunities, and follow-ups. It does not replace an accounting and inventory system.`,
  },
  {
    question: $localize`:@@blog.whatIsCrm.faq.q2:What are the types of CRM systems?`,
    answer: $localize`:@@blog.whatIsCrm.faq.a2:There are three types: operational, analytical, and collaborative. CRM is also classified by deployment into cloud, on-premise, and hybrid.`,
  },
  {
    question: $localize`:@@blog.whatIsCrm.faq.q3:What is the difference between CRM and ERP?`,
    answer: $localize`:@@blog.whatIsCrm.faq.a3:CRM manages the customer relationship and sales opportunities. ERP manages accounts, inventory, purchasing, and sales.`,
  },
  {
    question: $localize`:@@blog.whatIsCrm.faq.q4:Is CRM suitable for small businesses?`,
    answer: $localize`:@@blog.whatIsCrm.faq.a4:Yes, once there are many customers and follow-ups are shared between several employees. Simple systems are enough at first.`,
  },
  {
    question: $localize`:@@blog.whatIsCrm.faq.q5:What are examples of CRM systems?`,
    answer: $localize`:@@blog.whatIsCrm.faq.a5:Examples include Salesforce, Microsoft Dynamics 365, Zoho CRM, and HubSpot. The right one depends on size, activity, and the integrations you need.`,
  },
];

export const WHAT_IS_CRM_ARTICLE_CONTENT: BlogArticlePageContent = {
  hero: {
    cover: post.image,
    title: post.title,
    description: post.excerpt,
    author: 'Dyna Systems',
    date: post.date,
    readMinutes: post.readMinutes,
  },
  body: [
    {
      blocks: [
        {
          kind: 'paragraph',
          content: [
            { strong: $localize`:@@blog.whatIsCrm.intro.label:In brief:` },
            ' ',
            $localize`:@@blog.whatIsCrm.intro.text:CRM stands for Customer Relationship Management: a system that keeps customer data, interactions, sales opportunities, and follow-ups in one place. It does not manage accounts or inventory, which is why it works alongside an ERP system rather than replacing it.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsCrm.meaning.title:What is a CRM system?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsCrm.meaning.p1:CRM is a system (or a strategy supported by a system) for managing dealings with current and prospective customers. Instead of information being scattered across notebooks, messages, and papers, the system gathers it into one record per customer: who they are, what they bought, when we last contacted them, and what the next step is.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsCrm.does.title:What does a CRM system do?`,
      blocks: [
        {
          kind: 'list',
          items: [
            [
              { strong: $localize`:@@blog.whatIsCrm.does.l1.label:Store customer data:` },
              ' ',
              $localize`:@@blog.whatIsCrm.does.l1:names, contacts, addresses, and classification.`,
            ],
            [
              { strong: $localize`:@@blog.whatIsCrm.does.l2.label:Record interactions:` },
              ' ',
              $localize`:@@blog.whatIsCrm.does.l2:calls, visits, notes, and meetings.`,
            ],
            [
              { strong: $localize`:@@blog.whatIsCrm.does.l3.label:Manage sales opportunities:` },
              ' ',
              $localize`:@@blog.whatIsCrm.does.l3:from first interest to closing, and the stage of each opportunity.`,
            ],
            [
              { strong: $localize`:@@blog.whatIsCrm.does.l4.label:Reminders and follow-up:` },
              ' ',
              $localize`:@@blog.whatIsCrm.does.l4:tasks and alerts so no opportunity is missed.`,
            ],
            [
              { strong: $localize`:@@blog.whatIsCrm.does.l5.label:Reports:` },
              ' ',
              $localize`:@@blog.whatIsCrm.does.l5:who follows up with whom, how many opportunities are open, and where they stall.`,
            ],
          ],
        },
        {
          kind: 'heading',
          text: $localize`:@@blog.whatIsCrm.data.title:What data does it keep?`,
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsCrm.data.p:The system keeps four kinds of data: identity data (name, company, contact person, address, and contact details), interaction data (calls, visits, notes, and complaints), sales data (open opportunities, quotations, deal stages, and loss reasons), and classification data (industry, region, customer size, and category).`,
          ],
        },
        {
          kind: 'heading',
          text: $localize`:@@blog.whatIsCrm.journey.title:How does the customer journey move through CRM?`,
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsCrm.journey.p:A person starts as a lead, with the system recording their source and level of interest. Once they receive an offer, they become a sales opportunity whose stage and expected value are tracked. If they place an order, they become a customer whose orders and history are kept, and then a repeat customer the team follows up with and offers additional items.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsCrm.types.title:What are the types of CRM systems?`,
      blocks: [
        {
          kind: 'heading',
          text: $localize`:@@blog.whatIsCrm.types.operational.title:Operational CRM`,
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsCrm.types.operational.p:It focuses on automating day-to-day sales, marketing, and customer service, such as logging a call or following up on an order.`,
          ],
        },
        {
          kind: 'heading',
          text: $localize`:@@blog.whatIsCrm.types.analytical.title:Analytical CRM`,
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsCrm.types.analytical.p:It analyzes customer data and behavior, such as identifying and segmenting the most profitable customers.`,
          ],
        },
        {
          kind: 'heading',
          text: $localize`:@@blog.whatIsCrm.types.collaborative.title:Collaborative CRM`,
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsCrm.types.collaborative.p:It shares customer information between departments, so the sales team knows what the customer told customer service.`,
          ],
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsCrm.types.p:CRM is also classified by deployment into cloud, on-premise, and hybrid, like ERP systems. Well-known systems such as Salesforce, Microsoft Dynamics 365, Zoho, and HubSpot differ in whether they focus on sales, marketing, or service.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsCrm.benefits.title:What are the benefits of CRM?`,
      blocks: [
        {
          kind: 'list',
          items: [
            $localize`:@@blog.whatIsCrm.benefits.l1:One record per customer, visible to everyone who needs it.`,
            $localize`:@@blog.whatIsCrm.benefits.l2:Organized follow-up that reduces lost sales opportunities.`,
            $localize`:@@blog.whatIsCrm.benefits.l3:Continuity in the relationship when a representative or employee changes.`,
            $localize`:@@blog.whatIsCrm.benefits.l4:Reports that help management read the sales funnel.`,
            $localize`:@@blog.whatIsCrm.benefits.l5:Better customer service because the history is in front of the employee.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsCrm.limits.title:What are the drawbacks and limits of CRM?`,
      blocks: [
        {
          kind: 'list',
          items: [
            $localize`:@@blog.whatIsCrm.limits.l1:It depends on the team entering data; if they don't, it loses its value.`,
            $localize`:@@blog.whatIsCrm.limits.l2:It does not manage inventory, invoices, or accounting entries.`,
            $localize`:@@blog.whatIsCrm.limits.l3:It can become a burden if it asks field representatives to fill in many fields.`,
            $localize`:@@blog.whatIsCrm.limits.l4:It needs a connection to the ERP so sales can see customer prices, inventory, and balances.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsCrm.compare.title:What is the difference between CRM, ERP, and SFA?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsCrm.compare.p1:The three systems overlap in people's minds, even though each has a different focus:`,
          ],
        },
        {
          kind: 'table',
          head: [
            $localize`:@@blog.whatIsCrm.table.h1:System`,
            $localize`:@@blog.whatIsCrm.table.h2:Focus`,
            $localize`:@@blog.whatIsCrm.table.h3:Answers`,
            $localize`:@@blog.whatIsCrm.table.h4:Used by`,
          ],
          rows: [
            [
              ['CRM'],
              [$localize`:@@blog.whatIsCrm.table.r1c2:Customer relationship`],
              [
                $localize`:@@blog.whatIsCrm.table.r1c3:Who is the customer, and where does their opportunity stand?`,
              ],
              [$localize`:@@blog.whatIsCrm.table.r1c4:Sales, customer service, and marketing`],
            ],
            [
              ['ERP'],
              [$localize`:@@blog.whatIsCrm.table.r2c2:Company resources`],
              [
                $localize`:@@blog.whatIsCrm.table.r2c3:What is in stock, what have we sold, and how much profit?`,
              ],
              [$localize`:@@blog.whatIsCrm.table.r2c4:Accounting, warehouses, and purchasing`],
            ],
            [
              ['SFA'],
              [$localize`:@@blog.whatIsCrm.table.r3c2:Field representative work`],
              [
                $localize`:@@blog.whatIsCrm.table.r3c3:What did the representative do, sell, and collect today?`,
              ],
              [$localize`:@@blog.whatIsCrm.table.r3c4:Representatives and supervisors`],
            ],
          ],
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsCrm.compare.p2:Read the full definition of ERP in`,
            ' ',
            {
              link: {
                text: $localize`:@@blog.whatIsCrm.erpLink:What is ERP?`,
                href: '/blog/what-is-erp',
              },
            },
            $localize`:@@blog.whatIsCrm.compare.p3:, and of SFA in`,
            ' ',
            {
              link: {
                text: $localize`:@@blog.whatIsCrm.sfaLink:What is SFA?`,
                href: '/blog/what-is-sfa',
              },
            },
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsCrm.distribution.title:How is CRM used in distribution companies?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsCrm.distribution.p1:When a new representative takes over a territory, the system shows them the customers' history and previous visits, so the relationship does not start from zero. If a customer complains about a delay, the system brings their orders, notes, and complaints together in one record, so the response is faster and more accurate. If a store stops buying, the system alerts the supervisor after a period without orders so they can step in before the customer is lost. For a large customer with several branches, the system links the branches to one account and one interaction history.`,
          ],
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsCrm.distribution.p2:These cases work best when customer, sales, and collection data sit in one place, and when the representative logs activity from the field during the visit rather than at the end of the day.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsCrm.notEnough.title:When is CRM alone not enough for a distribution company?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsCrm.notEnough.p1:A distribution company relies on representatives who visit dozens of stores a day, take orders, sell from the van, and collect payments. This work needs more than storing customer data:`,
          ],
        },
        {
          kind: 'list',
          items: [
            $localize`:@@blog.whatIsCrm.notEnough.l1:A visit plan, a daily route, and location-based check-in.`,
            $localize`:@@blog.whatIsCrm.notEnough.l2:Customer-specific prices and available inventory at the time of the order.`,
            $localize`:@@blog.whatIsCrm.notEnough.l3:Van sales, collections, and invoice settlement.`,
            $localize`:@@blog.whatIsCrm.notEnough.l4:Offline work.`,
            $localize`:@@blog.whatIsCrm.notEnough.l5:Transactions reaching the ERP without re-entry.`,
          ],
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsCrm.notEnough.p2a:That is why these companies use SFA connected to the ERP, keeping each customer's record inside it. On its`,
            ' ',
            {
              link: {
                text: $localize`:@@blog.whatIsCrm.crmPageLink:CRM and activity management`,
                href: '/features/crm-activity-management',
              },
            },
            ' ',
            $localize`:@@blog.whatIsCrm.notEnough.p2b:page, DynaOps365 shows one unified record per customer: visits, activities, sales orders, and collections in a single timeline, logged from the field and visible to both the representative and the manager. For the connection to Dynamics 365, read the`,
            ' ',
            {
              link: {
                text: $localize`:@@blog.whatIsCrm.integrationLink:Dynamics 365 F&O integration page`,
                href: '/integration',
              },
            },
            '.',
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsCrm.challenges.title:What are the challenges of implementing CRM?`,
      blocks: [
        {
          kind: 'list',
          items: [
            [
              { strong: $localize`:@@blog.whatIsCrm.challenges.l1.label:Low team adoption:` },
              ' ',
              $localize`:@@blog.whatIsCrm.challenges.l1:happens when data entry is tiring or useless to the representative. The fix is to simplify the screens and tie data entry to what helps them.`,
            ],
            [
              {
                strong: $localize`:@@blog.whatIsCrm.challenges.l2.label:Duplicate and incomplete data:`,
              },
              ' ',
              $localize`:@@blog.whatIsCrm.challenges.l2:caused by multiple sources. The fix is to clean the data before migration and define one official source.`,
            ],
            [
              {
                strong: $localize`:@@blog.whatIsCrm.challenges.l3.label:No connection to the ERP:`,
              },
              ' ',
              $localize`:@@blog.whatIsCrm.challenges.l3:caused by separate systems. The fix is to connect customers, prices, and balances to the core system.`,
            ],
            [
              { strong: $localize`:@@blog.whatIsCrm.challenges.l4.label:System complexity:` },
              ' ',
              $localize`:@@blog.whatIsCrm.challenges.l4:caused by too many fields and reports. The fix is to start with what the team actually needs, then expand.`,
            ],
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsCrm.role.title:What does a CRM specialist do?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsCrm.role.p:A CRM specialist or administrator sets up the system and its permissions, keeps customer data clean, trains the team, prepares the reports management needs, and checks that the team logs its activities.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsCrm.success.title:How do you know CRM is working?`,
      blocks: [
        {
          kind: 'list',
          items: [
            $localize`:@@blog.whatIsCrm.success.l1:The share of customers with logged activity in the last 30 days.`,
            $localize`:@@blog.whatIsCrm.success.l2:Follow-up time on open opportunities.`,
            $localize`:@@blog.whatIsCrm.success.l3:The share of opportunities that turn into orders.`,
            $localize`:@@blog.whatIsCrm.success.l4:Completeness of core customer data.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsCrm.choose.title:How do you choose a CRM system?`,
      blocks: [
        {
          kind: 'list',
          items: [
            $localize`:@@blog.whatIsCrm.choose.l1:Define who will use it and when: office or field?`,
            $localize`:@@blog.whatIsCrm.choose.l2:Choose a system with simple data entry so the team adopts it.`,
            $localize`:@@blog.whatIsCrm.choose.l3:Make sure it connects to your ERP and accounting system.`,
            $localize`:@@blog.whatIsCrm.choose.l4:Ask for a demo built on a scenario from your real work.`,
            $localize`:@@blog.whatIsCrm.choose.l5:Ask about reports, permissions, and Arabic support.`,
          ],
        },
        {
          kind: 'paragraph',
          content: [
            {
              strong: $localize`:@@blog.whatIsCrm.cta:Do your representatives need one unified customer record connected to Dynamics 365?`,
            },
            ' ',
            {
              link: {
                text: $localize`:@@blog.whatIsCrm.demoLink:Book a demo`,
                href: '/demo',
              },
            },
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsCrm.faq.title:Frequently asked questions about CRM`,
      blocks: [{ kind: 'faq', items: FAQ_ITEMS }],
    },
  ],
  related: {
    title: $localize`:@@blog.related.title:Related articles`,
    posts: BLOG_CONTENT.posts.posts.filter((p) => p.href !== href),
  },
  footerCta: BLOG_CONTENT.footerCta,
};
