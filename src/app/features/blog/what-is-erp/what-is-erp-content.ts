import type { FaqItem } from '../../../shared/ui/faq-accordion/faq-accordion.model';
import { BLOG_CONTENT } from '../blog-content';
import type { BlogArticlePageContent } from '../components/blog-article-page/blog-article-page.model';

// Copy is English here; src/locale/ar/blog.json carries the Arabic under the same ids.
// Title, summary, date and cover come from this post's Blog page card so the two stay in sync.
const href = '/blog/what-is-erp';
const post = BLOG_CONTENT.posts.posts.find((p) => p.href === href)!;

const FAQ_ITEMS: FaqItem[] = [
  {
    question: $localize`:@@blog.whatIsErp.faq.q1:What does ERP mean?`,
    answer: $localize`:@@blog.whatIsErp.faq.a1:ERP stands for Enterprise Resource Planning. It is a system that brings accounting, inventory, purchasing, and sales together in one database.`,
  },
  {
    question: $localize`:@@blog.whatIsErp.faq.q2:What is the difference between ERP and accounting software?`,
    answer: $localize`:@@blog.whatIsErp.faq.a2:Accounting software focuses on journal entries, invoices, and financial reports. ERP covers finance, inventory, purchasing, sales, and human resources together.`,
  },
  {
    question: $localize`:@@blog.whatIsErp.faq.q3:Is ERP suitable for small businesses?`,
    answer: $localize`:@@blog.whatIsErp.faq.a3:It is once a business has several warehouses or branches and errors keep repeating between files. Before that, simple accounting software may be enough.`,
  },
  {
    question: $localize`:@@blog.whatIsErp.faq.q4:What are the best-known ERP systems?`,
    answer: $localize`:@@blog.whatIsErp.faq.a4:The best known include SAP, Oracle, Microsoft Dynamics 365, and Odoo. The right one depends on your size, industry, and budget.`,
  },
  {
    question: $localize`:@@blog.whatIsErp.faq.q5:How much does an ERP system cost?`,
    answer: $localize`:@@blog.whatIsErp.faq.a5:It depends on the number of users, the deployment model, and how much customization and training you need. Ask for a detailed quote after seeing the system working with your company's data.`,
  },
];

export const WHAT_IS_ERP_ARTICLE_CONTENT: BlogArticlePageContent = {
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
            { strong: $localize`:@@blog.whatIsErp.intro.label:In brief:` },
            ' ',
            $localize`:@@blog.whatIsErp.intro.text:ERP stands for Enterprise Resource Planning: one system that brings accounting, inventory, purchasing, and sales together in a shared database. Every transaction is recorded once and appears to every department at the same moment.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsErp.meaning.title:What does ERP mean?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsErp.meaning.p1:The full name is Enterprise Resource Planning. The resources are everything a company needs to operate: money, goods, suppliers, customers, and employees. The software is sometimes called an "ERP system" or simply "ERP", and both mean the same thing.`,
          ],
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsErp.meaning.p2:The core idea is that departments no longer keep separate files. Sales enters the order, and the warehouse and the accountant see it without anyone typing it again. Errors drop, and management reads from one set of numbers.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsErp.how.title:How does ERP work? An example from a distribution company`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsErp.how.p1:Imagine a food distribution company that receives an order from a store. In the ERP system, the order starts as a sales order with the items, quantities, and the customer's prices. The system checks inventory, reserves the available quantity, and warns about any shortage. The warehouse then prepares the order, and when the goods leave, the stock balance drops automatically.`,
          ],
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsErp.how.p2:After delivery, the invoice is issued and the revenue entry is posted without extra input from the accountant. When the payment is collected, it is settled against the invoice and the customer's balance is updated. If an item falls below its reorder point, the system suggests a purchase order to the supplier. Each step feeds the next because everyone works from the same data.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsErp.modules.title:What are the core modules of an ERP system?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsErp.modules.p1:ERP systems are made of modules that run on one database. Names differ between vendors, but the most common modules are:`,
          ],
        },
        {
          kind: 'list',
          items: [
            [
              { strong: $localize`:@@blog.whatIsErp.modules.l1.label:Finance and accounting:` },
              ' ',
              $localize`:@@blog.whatIsErp.modules.l1:Journal entries, receivables and payables, invoices, and financial reports.`,
            ],
            [
              { strong: $localize`:@@blog.whatIsErp.modules.l2.label:Inventory and warehouses:` },
              ' ',
              $localize`:@@blog.whatIsErp.modules.l2:Balances, movements, stock counts, and transfers between warehouses.`,
            ],
            [
              { strong: $localize`:@@blog.whatIsErp.modules.l3.label:Purchasing:` },
              ' ',
              $localize`:@@blog.whatIsErp.modules.l3:Purchase requests, suppliers, and goods receipt.`,
            ],
            [
              { strong: $localize`:@@blog.whatIsErp.modules.l4.label:Sales:` },
              ' ',
              $localize`:@@blog.whatIsErp.modules.l4:Quotations, sales orders, pricing, and customer-specific prices.`,
            ],
            [
              { strong: $localize`:@@blog.whatIsErp.modules.l5.label:Human resources:` },
              ' ',
              $localize`:@@blog.whatIsErp.modules.l5:Employee records, payroll, and attendance.`,
            ],
            [
              { strong: $localize`:@@blog.whatIsErp.modules.l6.label:Manufacturing:` },
              ' ',
              $localize`:@@blog.whatIsErp.modules.l6:Production orders, bills of materials, and batch costing, needed only by manufacturers.`,
            ],
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsErp.benefits.title:What are the benefits of an ERP system?`,
      blocks: [
        {
          kind: 'list',
          items: [
            [
              { strong: $localize`:@@blog.whatIsErp.benefits.l1.label:One source of data:` },
              ' ',
              $localize`:@@blog.whatIsErp.benefits.l1:Sales, inventory, and accounting figures match because they come from one database.`,
            ],
            [
              { strong: $localize`:@@blog.whatIsErp.benefits.l2.label:Less duplicate entry:` },
              ' ',
              $localize`:@@blog.whatIsErp.benefits.l2:An order is recorded once and its data moves between departments.`,
            ],
            [
              { strong: $localize`:@@blog.whatIsErp.benefits.l3.label:Timely reports:` },
              ' ',
              $localize`:@@blog.whatIsErp.benefits.l3:Management sees sales, inventory, and receivables without waiting for files to be compiled.`,
            ],
            [
              { strong: $localize`:@@blog.whatIsErp.benefits.l4.label:Control and permissions:` },
              ' ',
              $localize`:@@blog.whatIsErp.benefits.l4:Each user has their own permissions, and sensitive operations can require approval.`,
            ],
            [
              { strong: $localize`:@@blog.whatIsErp.benefits.l5.label:Compliance:` },
              ' ',
              $localize`:@@blog.whatIsErp.benefits.l5:Many systems support the e-invoicing and tax requirements in your country.`,
            ],
            [
              { strong: $localize`:@@blog.whatIsErp.benefits.l6.label:Room to grow:` },
              ' ',
              $localize`:@@blog.whatIsErp.benefits.l6:You add modules or branches without building a new system.`,
            ],
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsErp.accounting.title:What is the difference between ERP and accounting software?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsErp.accounting.p1:Accounting software focuses on journal entries, invoices, and financial reports, and it is enough for small businesses with simple operations. ERP adds the rest of the operations to accounting in one database. The table summarizes the main differences:`,
          ],
        },
        {
          kind: 'table',
          head: [
            $localize`:@@blog.whatIsErp.table.h1:Aspect`,
            $localize`:@@blog.whatIsErp.table.h2:Accounting software`,
            $localize`:@@blog.whatIsErp.table.h3:ERP system`,
          ],
          rows: [
            [
              [$localize`:@@blog.whatIsErp.table.r1c1:Scope`],
              [
                $localize`:@@blog.whatIsErp.table.r1c2:Journal entries, invoices, and financial reports`,
              ],
              [
                $localize`:@@blog.whatIsErp.table.r1c3:Finance, inventory, purchasing, sales, manufacturing, and human resources`,
              ],
            ],
            [
              [$localize`:@@blog.whatIsErp.table.r2c1:Data`],
              [$localize`:@@blog.whatIsErp.table.r2c2:Mostly financial`],
              [$localize`:@@blog.whatIsErp.table.r2c3:Financial and operational in one database`],
            ],
            [
              [$localize`:@@blog.whatIsErp.table.r3c1:Integration`],
              [$localize`:@@blog.whatIsErp.table.r3c2:Needs links to other systems`],
              [$localize`:@@blog.whatIsErp.table.r3c3:Its modules are connected from the start`],
            ],
            [
              [$localize`:@@blog.whatIsErp.table.r4c1:Complexity and cost`],
              [$localize`:@@blog.whatIsErp.table.r4c2:Simpler and lower`],
              [$localize`:@@blog.whatIsErp.table.r4c3:Higher, with setup time and effort`],
            ],
            [
              [$localize`:@@blog.whatIsErp.table.r5c1:Suited to`],
              [$localize`:@@blog.whatIsErp.table.r5c2:Small businesses with simple operations`],
              [
                $localize`:@@blog.whatIsErp.table.r5c3:Businesses with inventory, branches, and interconnected operations`,
              ],
            ],
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsErp.crmSfa.title:What is the difference between ERP, CRM, and SFA?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsErp.crmSfa.p1:ERP is often confused with two related systems. ERP answers questions such as: what do we own, what have we sold, and how much profit did we make? It is used by accounting, warehouse, purchasing, and management teams. CRM answers: who are our customers, and where do our sales opportunities stand? It is used by sales and customer service teams.`,
          ],
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsErp.crmSfa.p2:SFA answers a third question: what did the sales representative do with customers today? It is used by representatives, supervisors, and the sales manager. Read more about CRM in`,
            ' ',
            {
              link: {
                text: $localize`:@@blog.whatIsErp.crmLink:What is CRM?`,
                href: '/blog/what-is-crm',
              },
            },
            $localize`:@@blog.whatIsErp.crmSfa.p3:, and about SFA in`,
            ' ',
            {
              link: {
                text: $localize`:@@blog.whatIsErp.sfaLink:What is SFA?`,
                href: '/blog/what-is-sfa',
              },
            },
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsErp.deployment.title:What are the ERP deployment types?`,
      blocks: [
        { kind: 'heading', text: $localize`:@@blog.whatIsErp.deployment.cloud.title:Cloud ERP` },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsErp.deployment.cloud.p:The system runs on the vendor's servers and you reach it over the internet. It goes live faster and updates automatically without in-house servers, but it depends on the connection and on the vendor's terms.`,
          ],
        },
        {
          kind: 'heading',
          text: $localize`:@@blog.whatIsErp.deployment.onPremise.title:On-premise ERP`,
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsErp.deployment.onPremise.p:The system runs on the company's own servers, giving it full control over its data and infrastructure. The price is maintenance, updates, and hardware costs that the company carries itself.`,
          ],
        },
        { kind: 'heading', text: $localize`:@@blog.whatIsErp.deployment.hybrid.title:Hybrid ERP` },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsErp.deployment.hybrid.p:It combines an on-premise part with a cloud part and suits companies that are moving gradually. Its drawback is the complexity of managing and connecting the two parts.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsErp.industries.title:What does each industry need from ERP?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsErp.industries.p1:The foundation is the same, but needs change with the business. Distribution and wholesale companies need multi-warehouse inventory, customer-specific prices, credit management, and collections. Retail needs points of sale, branches, and real-time inventory. Manufacturing needs bills of materials, production orders, and costing.`,
          ],
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsErp.industries.p2:Pharmaceuticals and food need batches, expiry dates, and traceability so that expired products can be pulled from sale. Building materials need multiple units of measure and prices that change with quantity, such as selling by the meter, the ton, and the piece.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsErp.einvoicing.title:How does ERP relate to e-invoicing?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsErp.einvoicing.p1:Countries in the region run e-invoicing systems: in Saudi Arabia it is applied by the Zakat, Tax and Customs Authority, and in Egypt by the Egyptian Tax Authority. These systems require invoices to be issued from software that can connect, sign, and store the data. That is why buyers ask vendors about local compliance before choosing.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsErp.when.title:When does your company need ERP?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsErp.when.p1:There are no magic numbers, but these signs show that separate files are no longer enough:`,
          ],
        },
        {
          kind: 'list',
          items: [
            $localize`:@@blog.whatIsErp.when.l1:The same data is entered in more than one program or Excel file.`,
            $localize`:@@blog.whatIsErp.when.l2:Inventory figures differ between the warehouse, accounting, and sales.`,
            $localize`:@@blog.whatIsErp.when.l3:Reports are late because they are compiled by hand.`,
            $localize`:@@blog.whatIsErp.when.l4:You are adding branches, warehouses, or sales representatives and need one view.`,
            $localize`:@@blog.whatIsErp.when.l5:You need e-invoicing compliance and approval controls.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsErp.choose.title:How do you choose the right ERP system?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsErp.choose.p1:Ask the vendor these questions before you commit:`,
          ],
        },
        {
          kind: 'list',
          items: [
            $localize`:@@blog.whatIsErp.choose.l1:Does it cover my core operations without heavy customization?`,
            $localize`:@@blog.whatIsErp.choose.l2:Does it support e-invoicing in my country?`,
            $localize`:@@blog.whatIsErp.choose.l3:Does it work in Arabic and with multiple currencies?`,
            $localize`:@@blog.whatIsErp.choose.l4:How does it connect to other systems, such as a field sales application?`,
            $localize`:@@blog.whatIsErp.choose.l5:Which deployment models are available: cloud or on-premise?`,
            $localize`:@@blog.whatIsErp.choose.l6:How are permissions and approvals managed?`,
            $localize`:@@blog.whatIsErp.choose.l7:What local support and training are available after go-live?`,
            $localize`:@@blog.whatIsErp.choose.l8:How are version upgrades handled without disrupting work?`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsErp.steps.title:What are the steps to implement ERP?`,
      blocks: [
        {
          kind: 'list',
          items: [
            $localize`:@@blog.whatIsErp.steps.l1:Define the company's needs and measurable goals, such as shortening the month-end close.`,
            $localize`:@@blog.whatIsErp.steps.l2:Choose the right solution and vendor after seeing a demo with your company's data.`,
            $localize`:@@blog.whatIsErp.steps.l3:Form a team from the departments involved and appoint a project manager.`,
            $localize`:@@blog.whatIsErp.steps.l4:Prepare the master data: customers, items, suppliers, and opening balances.`,
            $localize`:@@blog.whatIsErp.steps.l5:Train users and test the system on real scenarios before go-live.`,
            $localize`:@@blog.whatIsErp.steps.l6:Go live, follow up on feedback, and refine the settings.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsErp.mistakes.title:What are common ERP implementation mistakes?`,
      blocks: [
        {
          kind: 'list',
          items: [
            $localize`:@@blog.whatIsErp.mistakes.l1:Buying the system before documenting current processes.`,
            $localize`:@@blog.whatIsErp.mistakes.l2:Moving unclean data into the new system.`,
            $localize`:@@blog.whatIsErp.mistakes.l3:Neglecting user training.`,
            $localize`:@@blog.whatIsErp.mistakes.l4:Over-customizing, which makes later updates harder.`,
            $localize`:@@blog.whatIsErp.mistakes.l5:Leaving field work outside the system, so manual entry comes back through the back door.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsErp.field.title:ERP in distribution companies: the gap in the field`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsErp.field.p1:ERP covers the warehouse and accounting well, but the sales representative visiting customers works outside the system. The representative writes the order down and the office enters it later, so duplicate entry returns and orders are delayed. The fix is an SFA application connected to the ERP that shows the representative customer prices and inventory, and sends orders and collections into it.`,
          ],
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.whatIsErp.field.p2:For example, companies on Dynamics 365 Finance and Operations can connect their sales team through DynaOps365 without creating a parallel database. Read the details on the`,
            ' ',
            {
              link: {
                text: $localize`:@@blog.whatIsErp.integrationLink:Dynamics 365 F&O integration page`,
                href: '/integration',
              },
            },
            $localize`:@@blog.whatIsErp.field.p3: and in the article`,
            ' ',
            {
              link: {
                text: $localize`:@@blog.whatIsErp.sfaD365Link:SFA and Microsoft Dynamics 365 Finance and Operations`,
                href: '/blog/sfa-and-microsoft-dynamics-365-finance-and-operations',
              },
            },
            '.',
          ],
        },
        {
          kind: 'paragraph',
          content: [
            {
              strong: $localize`:@@blog.whatIsErp.cta:Do you run a distribution company on an ERP and want to connect your representatives to it? See how DynaOps365 works.`,
            },
            ' ',
            {
              link: {
                text: $localize`:@@blog.whatIsErp.demoLink:Book a demo`,
                href: '/demo',
              },
            },
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.whatIsErp.faq.title:Frequently asked questions about ERP`,
      blocks: [{ kind: 'faq', items: FAQ_ITEMS }],
    },
  ],
  related: {
    title: $localize`:@@blog.related.title:Related articles`,
    posts: BLOG_CONTENT.posts.posts.filter((p) => p.href !== href),
  },
  footerCta: BLOG_CONTENT.footerCta,
};
