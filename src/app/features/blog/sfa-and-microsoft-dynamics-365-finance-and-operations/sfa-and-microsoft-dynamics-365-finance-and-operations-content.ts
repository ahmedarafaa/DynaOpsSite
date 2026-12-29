import type { FaqItem } from '../../../shared/ui/faq-accordion/faq-accordion.model';
import { BLOG_CONTENT } from '../blog-content';
import type { BlogArticlePageContent } from '../components/blog-article-page/blog-article-page.model';

// Copy is English here; src/locale/ar/blog.json carries the Arabic under the same ids.
// Title, summary, date and cover come from this post's Blog page card so the two stay in sync.
const href = '/blog/sfa-and-microsoft-dynamics-365-finance-and-operations';
const post = BLOG_CONTENT.posts.posts.find((p) => p.href === href)!;

const FAQ_ITEMS: FaqItem[] = [
  {
    question: $localize`:@@blog.sfaD365.faq.q1:Does Dynamics 365 Finance and Operations include SFA for representatives?`,
    answer: $localize`:@@blog.sfaD365.faq.a1:F&O is an ERP system for managing finance, inventory, purchasing, and sales orders. Field representatives usually need an SFA layer connected to it.`,
  },
  {
    question: $localize`:@@blog.sfaD365.faq.q2:How does SFA connect to F&O?`,
    answer: $localize`:@@blog.sfaD365.faq.a2:It connects through standard Microsoft APIs. It reads customer, price, and inventory data, and sends sales orders and collections.`,
  },
  {
    question: $localize`:@@blog.sfaD365.faq.q3:Is data duplicated between SFA and F&O?`,
    answer: $localize`:@@blog.sfaD365.faq.a3:With an SFA solution built specifically for F&O, F&O remains the main data source. No parallel customer, price, or inventory records are created.`,
  },
  {
    question: $localize`:@@blog.sfaD365.faq.q4:Can the representative application work offline?`,
    answer: $localize`:@@blog.sfaD365.faq.a4:Yes, in solutions that support offline mode. Representatives can save visits and orders on the device, then synchronize them with F&O automatically when the connection returns.`,
  },
  {
    question: $localize`:@@blog.sfaD365.faq.q5:Do I need to change my existing F&O system to use SFA?`,
    answer: $localize`:@@blog.sfaD365.faq.a5:No. F&O stays as it is, and the field application is added on top of it. The goal is to extend the existing system to the sales team.`,
  },
];
export const SFA_D365_ARTICLE_CONTENT: BlogArticlePageContent = {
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
            { strong: $localize`:@@blog.sfaD365.intro.label:In brief:` },
            ' ',
            $localize`:@@blog.sfaD365.intro.text:Dynamics 365 Finance and Operations is the ERP that manages accounts, inventory, purchasing, and sales orders. SFA is the field layer representatives use to record visits, orders, van sales, and collections. F&O remains the main data source, while SFA transfers field activity into it without entering the same data twice.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.sfaD365.summary.title:Quick summary`,
      blocks: [
        {
          kind: 'list',
          items: [
            [
              { strong: 'F&O' },
              ' ',
              $localize`:@@blog.sfaD365.summary1:is the ERP system that manages the company's official records: customers, items, prices, inventory, invoices, and accounts.`,
            ],
            [
              { strong: 'SFA' },
              ' ',
              $localize`:@@blog.sfaD365.summary2:is the field application representatives use for visit plans, orders, van sales, and collections.`,
            ],
            $localize`:@@blog.sfaD365.summary3:Good integration gives both systems one source of data: no duplicate database and no repeated manual entry.`,
            $localize`:@@blog.sfaD365.summary4:Choose an SFA solution built on standard Microsoft interfaces, with offline support and approval workflows.`,
          ],
        },
      ],
    },

    {
      title: $localize`:@@blog.sfaD365.section1:What is Dynamics 365 Finance and Operations?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.sfaD365.section1.p1:It is Microsoft's ERP system for medium and large organizations. It covers finance, supply chain, inventory, purchasing, and sales within one system. Learn more about these systems in our article`,
            ' ',
            {
              link: {
                text: $localize`:@@blog.sfaD365.erpLink:What is ERP?`,
                href: '/blog/what-is-erp',
              },
            },
            '.',
          ],
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.sfaD365.section1.p2:The administrative and accounting teams work in F&O from the office. A representative who visits customers throughout the day does not work from the office, and this is where the need for an SFA layer begins.`,
          ],
        },
      ],
    },

    {
      title: $localize`:@@blog.sfaD365.section2:Does F&O include SFA for field representatives?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.sfaD365.section2.p1:F&O is not designed to run a representative's working day in the field. It manages company records and internal operations, while a representative needs a visit plan, location-based attendance, order entry in front of the customer, van sales, collections, and offline access. This is why companies add an SFA layer on top of F&O.`,
          ],
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.sfaD365.rule.text:The simple rule for dividing the roles: keep official records in F&O, and manage the representative's daily field work in SFA. The table below compares the role of each system:`,
          ],
        },
        {
          kind: 'table',
          head: [
            $localize`:@@blog.sfaD365.table1.h1:Task`,
            $localize`:@@blog.sfaD365.table1.h2:Handled by F&O`,
            $localize`:@@blog.sfaD365.table1.h3:Handled by SFA`,
          ],
          rows: [
            [
              [$localize`:@@blog.sfaD365.table1.r1c1:Customer, item, and price data`],
              [$localize`:@@blog.sfaD365.table1.r1c2:Official source of the data`],
              [
                $localize`:@@blog.sfaD365.table1.r1c3:Displays it to the representative during the visit`,
              ],
            ],
            [
              [$localize`:@@blog.sfaD365.table1.r2c1:Inventory`],
              [$localize`:@@blog.sfaD365.table1.r2c2:Manages warehouses and stock balances`],
              [
                $localize`:@@blog.sfaD365.table1.r2c3:Shows available stock while creating an order`,
              ],
            ],
            [
              [$localize`:@@blog.sfaD365.table1.r3c1:Sales order`],
              [
                $localize`:@@blog.sfaD365.table1.r3c2:Receives the order and processes it through invoicing`,
              ],
              [
                $localize`:@@blog.sfaD365.table1.r3c3:Lets the representative create the order in front of the customer`,
              ],
            ],
            [
              [$localize`:@@blog.sfaD365.table1.r4c1:Invoices and journals`],
              [$localize`:@@blog.sfaD365.table1.r4c2:Issues invoices and posts entries`],
              [$localize`:@@blog.sfaD365.table1.r4c3:Does not handle these operations`],
            ],
            [
              [$localize`:@@blog.sfaD365.table1.r5c1:Visits, GPS, and offline work`],
              [$localize`:@@blog.sfaD365.table1.r5c2:Outside its scope`],
              [$localize`:@@blog.sfaD365.table1.r5c3:Plans, records, and synchronizes them`],
            ],
          ],
        },
      ],
    },

    {
      title: $localize`:@@blog.sfaD365.section3:How does SFA integration with F&O work?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.sfaD365.section3.p1:Imagine a representative visiting a store in the morning. Before the visit, the representative opens the daily plan and sees the customers to visit. Their details and account information come from F&O. On arrival, the representative records attendance at the location and checks the customer's special price and available inventory, both provided by F&O.`,
          ],
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.sfaD365.section3.p2:The representative then creates the sales order in front of the customer. After the approval workflow, the order reaches F&O, which handles fulfillment, invoicing, and accounting entries. If the representative collects cash or a cheque, the collection is recorded during the same visit and linked to the customer's account. After the visit, a visit report is automatically sent to the supervisor.`,
          ],
        },
        {
          kind: 'heading',
          text: $localize`:@@blog.sfaD365.section3.dataTitle:What data moves between the two systems?`,
        },
        {
          kind: 'list',
          items: [
            [
              { strong: $localize`:@@blog.sfaD365.section3.l1.label:From F&O to SFA:` },
              ' ',
              $localize`:@@blog.sfaD365.section3.l1:customer accounts, items, customer-specific prices, and available inventory.`,
            ],
            [
              { strong: $localize`:@@blog.sfaD365.section3.l2.label:From SFA to F&O:` },
              ' ',
              $localize`:@@blog.sfaD365.section3.l2:sales orders and collections created by the representative in the field.`,
            ],
            [
              { strong: $localize`:@@blog.sfaD365.section3.l3.label:Between the systems:` },
              ' ',
              $localize`:@@blog.sfaD365.section3.l3:approvals for orders, discounts, and returns before the transaction is completed.`,
            ],
          ],
        },
        {
          kind: 'heading',
          text: $localize`:@@blog.sfaD365.section3.rolesTitle:What changes for each role in the company?`,
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.sfaD365.section3.rolesText:The representative sends one order from the application using the customer's price and available stock, instead of writing it on paper and checking it again later. The supervisor follows visits and orders during the day instead of hearing about them after the day ends. The accountant receives ready transactions in F&O without manual entry. The warehouse employee sees fulfillment orders directly, and the sales manager tracks sales and collections against the target.`,
          ],
        },
      ],
    },

    {
      title: $localize`:@@blog.sfaD365.section4:Why do you need approvals before posting transactions?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.sfaD365.section4.p1:An exceptional discount, a product return, or a large collection should not reach the accounts before the responsible person reviews it. A good SFA solution therefore provides`,
            ' ',
            {
              link: {
                text: $localize`:@@blog.sfaD365.workflowLink:configurable approval workflow`,
                href: '/features/workflow-approvals',
              },
            },
            ' ',
            $localize`:@@blog.sfaD365.section4.p2:for sales orders, discounts, returns, collections, and customer creation. The transaction is not completed in F&O until the required approval is granted.`,
          ],
        },
      ],
    },

    {
      title: $localize`:@@blog.sfaD365.section5:Can field representatives work without an internet connection?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.sfaD365.section5.p1:Many visits take place in areas with weak network coverage, such as warehouses, wholesale markets, and roads between cities. If the application stops when the network is unavailable, the representative's work stops too. The representative should be able to record visits, orders, and collections on the device, then have the data transferred to F&O automatically when the connection returns. Find more details on`,
            ' ',
            {
              link: {
                text: $localize`:@@blog.sfaD365.offlineLink:offline mode`,
                href: '/features/offline-mode',
              },
            },
            '.',
          ],
        },
      ],
    },

    {
      title: $localize`:@@blog.sfaD365.section6:What is the difference between Dynamics 365 Sales and field SFA?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.sfaD365.section6.p1:Microsoft also offers CRM applications such as Dynamics 365 Sales, which focus on leads, sales opportunities, and customer relationships. A distribution representative needs more than that: a daily visit plan, orders using customer-specific prices, van inventory, collections, and offline operation.`,
          ],
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.sfaD365.section6.p2:The right choice depends on your sales model: consultative selling with long opportunities, or field distribution with recurring visits and orders. To understand the difference between the two systems, read`,
            ' ',
            {
              link: {
                text: $localize`:@@blog.sfaD365.crmLink:What is CRM?`,
                href: '/blog/what-is-crm',
              },
            },
            '.',
          ],
        },
      ],
    },

    {
      title: $localize`:@@blog.sfaD365.section7:What are the options for covering field sales work with F&O?`,
      blocks: [
        {
          kind: 'table',
          head: [
            $localize`:@@blog.sfaD365.table2.h1:Approach`,
            $localize`:@@blog.sfaD365.table2.h2:How it works`,
            $localize`:@@blog.sfaD365.table2.h3:Main drawback`,
            $localize`:@@blog.sfaD365.table2.h4:Suitable for`,
          ],
          rows: [
            [
              [$localize`:@@blog.sfaD365.table2.r1c1:F&O alone with paper and manual entry`],
              [
                $localize`:@@blog.sfaD365.table2.r1c2:The representative writes the order, then the office enters it into F&O`,
              ],
              [
                $localize`:@@blog.sfaD365.table2.r1c3:Delayed orders, data-entry errors, and no field visibility`,
              ],
              [$localize`:@@blog.sfaD365.table2.r1c4:Very small teams with few visits`],
            ],
            [
              [$localize`:@@blog.sfaD365.table2.r2c1:General SFA with custom integration`],
              [
                $localize`:@@blog.sfaD365.table2.r2c2:A general sales application is connected to F&O through custom development`,
              ],
              [
                $localize`:@@blog.sfaD365.table2.r2c3:Integration and maintenance costs, with the risk of duplicate databases`,
              ],
              [$localize`:@@blog.sfaD365.table2.r2c4:Companies with a strong technical team`],
            ],
            [
              [$localize`:@@blog.sfaD365.table2.r3c1:SFA built specifically for F&O`],
              [
                $localize`:@@blog.sfaD365.table2.r3c2:A field application connects to F&O through standard Microsoft interfaces`,
              ],
              [$localize`:@@blog.sfaD365.table2.r3c3:Requires choosing a specialized provider`],
              [$localize`:@@blog.sfaD365.table2.r3c4:Distribution companies that rely on F&O`],
            ],
          ],
        },
      ],
    },

    {
      title: $localize`:@@blog.sfaD365.section8:What are common mistakes when connecting SFA to an ERP?`,
      blocks: [
        {
          kind: 'list',
          items: [
            $localize`:@@blog.sfaD365.section8.l1:Creating a second customer database inside the sales application, which causes customer records to conflict.`,
            $localize`:@@blog.sfaD365.section8.l2:Failing to configure approval workflows before going live.`,
            $localize`:@@blog.sfaD365.section8.l3:Transferring price data to the representative's application without reviewing it.`,
            $localize`:@@blog.sfaD365.section8.l4:Training representatives on screens that do not match their daily work.`,
            $localize`:@@blog.sfaD365.section8.l5:Not testing offline operation in the actual working areas.`,
            $localize`:@@blog.sfaD365.section8.l6:Launching in every branch at once instead of piloting with one team first.`,
          ],
        },
      ],
    },

    {
      title: $localize`:@@blog.sfaD365.section9:What should you ask before choosing an SFA solution for Dynamics?`,
      blocks: [
        {
          kind: 'list',
          items: [
            $localize`:@@blog.sfaD365.section9.l1:Does it connect to F&O through standard Microsoft interfaces, or through custom integration that is difficult to update?`,
            $localize`:@@blog.sfaD365.section9.l2:Does F&O remain the main data source, or does the solution create a parallel database?`,
            $localize`:@@blog.sfaD365.section9.l3:Can representatives work offline, and what data is stored on the device?`,
            $localize`:@@blog.sfaD365.section9.l4:Are customer-specific prices, promotions, and available inventory shown when an order is created?`,
            $localize`:@@blog.sfaD365.section9.l5:Is there an approval workflow for discounts, returns, and collections?`,
            $localize`:@@blog.sfaD365.section9.l6:Does it support van sales with separate inventory for each vehicle?`,
            $localize`:@@blog.sfaD365.section9.l7:Are invoices compatible with the electronic invoicing requirements in your country?`,
          ],
        },
      ],
    },

    {
      title: $localize`:@@blog.sfaD365.section10:How does DynaOps365 connect field sales with F&O?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.sfaD365.section10.p1:DynaOps365 is an SFA solution designed specifically for Microsoft Dynamics 365 Finance and Operations. It connects through standard Microsoft interfaces. F&O remains responsible for core ERP data and operations, and no duplicate database is created. Key capabilities for representatives include:`,
          ],
        },
        {
          kind: 'list',
          items: [
            [
              {
                link: {
                  text: $localize`:@@blog.sfaD365.feature.visitPlanning.link:Visit planning`,
                  href: '/features/visit-planning',
                },
              },
              ' ',
              $localize`:@@blog.sfaD365.feature.visitPlanning:and comparison of planned versus completed visits.`,
            ],
            [
              {
                link: {
                  text: $localize`:@@blog.sfaD365.feature.salesOrders.link:Sales order management`,
                  href: '/features/sales-order-management',
                },
              },
              ' ',
              $localize`:@@blog.sfaD365.feature.salesOrders:using customer-specific prices and available inventory.`,
            ],
            [
              {
                link: {
                  text: $localize`:@@blog.sfaD365.feature.vanSales.link:Van sales`,
                  href: '/features/van-sales',
                },
              },
              ' ',
              $localize`:@@blog.sfaD365.feature.vanSales:with separate inventory for each vehicle.`,
            ],
            [
              {
                link: {
                  text: $localize`:@@blog.sfaD365.feature.collections.link:Collections`,
                  href: '/features/collections-management',
                },
              },
              ' ',
              $localize`:@@blog.sfaD365.feature.collections:and invoice settlement during the visit.`,
            ],
            [
              {
                link: {
                  text: $localize`:@@blog.sfaD365.feature.gps.link:GPS tracking`,
                  href: '/features/gps-tracking',
                },
              },
              ' ',
              $localize`:@@blog.sfaD365.feature.gps:to record arrival and departure at customer locations.`,
            ],
          ],
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.sfaD365.section10.p2:Find the full explanation of the integration and the data exchanged between both systems on the`,
            ' ',
            {
              link: {
                text: $localize`:@@blog.sfaD365.integrationLink:Dynamics 365 F&O integration page`,
                href: '/integration',
              },
            },
            '.',
          ],
        },
        {
          kind: 'paragraph',
          content: [
            {
              strong: $localize`:@@blog.sfaD365.cta:Are you using Dynamics 365 and looking for SFA for your representatives? See DynaOps365 working with your business data.`,
            },
            ' ',
            {
              link: {
                text: $localize`:@@blog.sfaD365.demoLink:Book a demo`,
                href: '/demo',
              },
            },
          ],
        },
      ],
    },

    {
      title: $localize`:@@blog.sfaD365.faq.title:Frequently asked questions about SFA and Dynamics 365`,
      blocks: [{ kind: 'faq', items: FAQ_ITEMS }],
    },
  ],

  related: {
    title: $localize`:@@blog.related.title:Related articles`,
    posts: BLOG_CONTENT.posts.posts.filter((p) => p.href !== href),
  },

  footerCta: BLOG_CONTENT.footerCta,
};
