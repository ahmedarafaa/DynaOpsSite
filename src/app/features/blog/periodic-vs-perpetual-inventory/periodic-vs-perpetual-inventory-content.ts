import type { FaqItem } from '../../../shared/ui/faq-accordion/faq-accordion.model';
import { BLOG_CONTENT } from '../blog-content';
import type { BlogArticlePageContent } from '../components/blog-article-page/blog-article-page.model';

// Copy is English here; src/locale/ar/blog.json carries the Arabic under the same ids.
// Title, summary, date and cover come from this post's Blog page card so the two stay in sync.
const href = '/blog/periodic-vs-perpetual-inventory';
const post = BLOG_CONTENT.posts.posts.find((p) => p.href === href)!;

const FAQ_ITEMS: FaqItem[] = [
  {
    question: $localize`:@@blog.inventorySystems.faq.q1:What is the difference between periodic and perpetual inventory?`,
    answer: $localize`:@@blog.inventorySystems.faq.a1:Periodic inventory counts stock at the end of the period and calculates the cost with a formula. Perpetual inventory updates stock and cost with every movement.`,
  },
  {
    question: $localize`:@@blog.inventorySystems.faq.q2:When is periodic inventory used?`,
    answer: $localize`:@@blog.inventorySystems.faq.a2:In small businesses with few items and limited movement, where a count at the end of the period is enough.`,
  },
  {
    question: $localize`:@@blog.inventorySystems.faq.q3:Does perpetual inventory replace physical counts?`,
    answer: $localize`:@@blog.inventorySystems.faq.a3:No. Physical counts are still needed to reconcile with the system balance, but they are done by sample instead of counting everything at the end of the period.`,
  },
  {
    question: $localize`:@@blog.inventorySystems.faq.q4:Which is more accurate for the cost of sales?`,
    answer: $localize`:@@blog.inventorySystems.faq.a4:Perpetual inventory is more accurate because it records the cost of each sale. Periodic inventory derives the cost from the end-of-period formula.`,
  },
  {
    question: $localize`:@@blog.inventorySystems.faq.q5:Does the inventory system affect the cost of goods sold?`,
    answer: $localize`:@@blog.inventorySystems.faq.a5:Yes. Periodic inventory folds shortages and damage into the cost, while perpetual inventory shows them as a separate difference between the system and the count.`,
  },
];

export const INVENTORY_SYSTEMS_ARTICLE_CONTENT: BlogArticlePageContent = {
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
            { strong: $localize`:@@blog.inventorySystems.intro.label:In brief:` },
            ' ',
            $localize`:@@blog.inventorySystems.intro.text:A periodic inventory system determines stock by a physical count at the end of the period, then calculates the cost of goods sold with a formula. A perpetual system updates the stock balance and the cost of sales with every purchase or sale. Perpetual is more accurate, but it needs a system that records movements as they happen.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.inventorySystems.periodic.title:What is a periodic inventory system?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.inventorySystems.periodic.p1:In a periodic inventory system, the stock balance is not recorded with every transaction. Purchases are recorded in a purchases account, and the cost of sales is calculated only at the end of the period. The goods are physically counted and the balance is valued, then the cost is derived with the formula:`,
          ],
        },
        {
          kind: 'paragraph',
          content: [
            {
              strong: $localize`:@@blog.inventorySystems.periodic.formula:Cost of goods sold = Opening inventory + Purchases − Closing inventory`,
            },
          ],
        },
        {
          kind: 'paragraph',
          content: [
            { strong: $localize`:@@blog.inventorySystems.pros.label:Advantages:` },
            ' ',
            $localize`:@@blog.inventorySystems.periodic.pros:Simple, low-cost, and does not require recording the cost of each transaction.`,
          ],
        },
        {
          kind: 'paragraph',
          content: [
            { strong: $localize`:@@blog.inventorySystems.cons.label:Disadvantages:` },
            ' ',
            $localize`:@@blog.inventorySystems.periodic.cons:The true balance is unknown between counts, theft and damage are discovered late, sales may stop while goods are counted, and it does not give an accurate cost of sales per transaction.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.inventorySystems.perpetual.title:What is a perpetual inventory system?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.inventorySystems.perpetual.p1:In a perpetual inventory system, the inventory account is updated with every transaction. A purchase increases inventory, and a sale posts the cost-of-sales entry and reduces inventory at the same moment. The stock balance in the system is known at any time and is compared with physical counts to find discrepancies.`,
          ],
        },
        {
          kind: 'paragraph',
          content: [
            { strong: $localize`:@@blog.inventorySystems.pros.label:Advantages:` },
            ' ',
            $localize`:@@blog.inventorySystems.perpetual.pros:A real-time balance, early detection of discrepancies, more accurate inventory and profitability reports, and timely reordering.`,
          ],
        },
        {
          kind: 'paragraph',
          content: [
            { strong: $localize`:@@blog.inventorySystems.cons.label:Disadvantages:` },
            ' ',
            $localize`:@@blog.inventorySystems.perpetual.cons:It needs a system that records every movement, requires discipline in entering receipts and deliveries, and costs more. Periodic physical counts are still needed for reconciliation.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.inventorySystems.diff.title:What is the difference between periodic and perpetual inventory?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.inventorySystems.diff.p1:The table summarizes the main differences between the two systems:`,
          ],
        },
        {
          kind: 'table',
          head: [
            $localize`:@@blog.inventorySystems.table.h1:Aspect`,
            $localize`:@@blog.inventorySystems.table.h2:Periodic inventory`,
            $localize`:@@blog.inventorySystems.table.h3:Perpetual inventory`,
          ],
          rows: [
            [
              [$localize`:@@blog.inventorySystems.table.r1c1:When inventory is updated`],
              [
                $localize`:@@blog.inventorySystems.table.r1c2:At the end of the period, after the count`,
              ],
              [$localize`:@@blog.inventorySystems.table.r1c3:With every purchase or sale`],
            ],
            [
              [$localize`:@@blog.inventorySystems.table.r2c1:Cost of sales calculation`],
              [$localize`:@@blog.inventorySystems.table.r2c2:By formula at the end of the period`],
              [$localize`:@@blog.inventorySystems.table.r2c3:An entry with every sale`],
            ],
            [
              [$localize`:@@blog.inventorySystems.table.r3c1:Recording purchases`],
              [$localize`:@@blog.inventorySystems.table.r3c2:Recorded in the “Purchases” account`],
              [
                $localize`:@@blog.inventorySystems.table.r3c3:Recorded directly in the “Inventory” account`,
              ],
            ],
            [
              [$localize`:@@blog.inventorySystems.table.r4c1:Knowing the balance`],
              [$localize`:@@blog.inventorySystems.table.r4c2:Approximate between counts`],
              [$localize`:@@blog.inventorySystems.table.r4c3:Real-time from the system`],
            ],
            [
              [$localize`:@@blog.inventorySystems.table.r5c1:Detecting shortages and damage`],
              [
                $localize`:@@blog.inventorySystems.table.r5c2:Late, and mixed into the cost of sales`,
              ],
              [
                $localize`:@@blog.inventorySystems.table.r5c3:Early, shown as a difference between the system and the count`,
              ],
            ],
            [
              [$localize`:@@blog.inventorySystems.table.r6c1:Physical count`],
              [$localize`:@@blog.inventorySystems.table.r6c2:The basis of the calculation`],
              [$localize`:@@blog.inventorySystems.table.r6c3:For reconciliation and audit only`],
            ],
            [
              [$localize`:@@blog.inventorySystems.table.r7c1:Effort and cost`],
              [
                $localize`:@@blog.inventorySystems.table.r7c2:Lower; a ledger or simple software is enough`,
              ],
              [
                $localize`:@@blog.inventorySystems.table.r7c3:Higher; needs a system that records every movement`,
              ],
            ],
            [
              [$localize`:@@blog.inventorySystems.table.r8c1:Suited to`],
              [$localize`:@@blog.inventorySystems.table.r8c2:Small businesses with few items`],
              [
                $localize`:@@blog.inventorySystems.table.r8c3:Companies with high activity and multiple warehouses`,
              ],
            ],
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.inventorySystems.example.title:A worked example of the difference`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.inventorySystems.example.p1:The figures are illustrative: opening inventory is 100,000, and the company bought goods worth 60,000 during the period. The physical count at the end of the period showed goods worth 90,000.`,
          ],
        },
        {
          kind: 'list',
          items: [
            [
              {
                strong: $localize`:@@blog.inventorySystems.example.l1.label:With periodic inventory:`,
              },
              ' ',
              $localize`:@@blog.inventorySystems.example.l1:Cost of sales = 100,000 + 60,000 − 90,000 = 70,000. This 70,000 includes any shortage or damage without showing it separately.`,
            ],
            [
              {
                strong: $localize`:@@blog.inventorySystems.example.l2.label:With perpetual inventory:`,
              },
              ' ',
              $localize`:@@blog.inventorySystems.example.l2:The system recorded the actual cost of sales for the movements: 65,000. So the system's stock balance is 100,000 + 60,000 − 65,000 = 95,000. The physical count is 90,000, so the 5,000 difference is the shortage, and it shows clearly for investigation.`,
            ],
          ],
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.inventorySystems.example.p2:The result: with periodic inventory the 5,000 was lost inside the cost of sales; with perpetual inventory it appeared as a separate line that can be investigated.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.inventorySystems.entries.title:What are the accounting entries in each system?`,
      blocks: [
        {
          kind: 'heading',
          text: $localize`:@@blog.inventorySystems.entries.purchase.title:When buying goods on credit`,
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.inventorySystems.entries.purchase.p:In the periodic system, the entry debits purchases and credits suppliers. In the perpetual system, it debits inventory and credits suppliers directly.`,
          ],
        },
        {
          kind: 'heading',
          text: $localize`:@@blog.inventorySystems.entries.sale.title:When selling goods`,
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.inventorySystems.entries.sale.p:In the periodic system, only the revenue entry is recorded: debit customers, credit sales. In the perpetual system there are two entries: the same revenue entry, and a cost entry that debits cost of sales and credits inventory.`,
          ],
        },
        {
          kind: 'heading',
          text: $localize`:@@blog.inventorySystems.entries.close.title:At the end of the period`,
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.inventorySystems.entries.close.p:The periodic system needs an adjusting entry to record the counted inventory, close purchases, and determine the cost of sales. In the perpetual system, the adjustment is limited to any difference between the system balance and the physical count.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.inventorySystems.statements.title:How do the two systems affect the financial statements?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.inventorySystems.statements.p1:On the balance sheet, periodic inventory shows the closing balance after the count, while perpetual inventory shows the system balance after the difference is adjusted. On the income statement, periodic cost of sales comes from the formula and includes shortages and damage, while perpetual cost of sales comes from the recorded entries, with shortages shown as a separate line.`,
          ],
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.inventorySystems.statements.p2:Gross profit is therefore more accurate with perpetual inventory because it is based on the cost of each transaction, while with periodic inventory it is affected by any counting error. Interim statements during the year are available at any time with perpetual inventory, while periodic inventory needs a count or an estimate.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.inventorySystems.valuation.title:How is inventory valued under each system?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.inventorySystems.valuation.p1:The company chooses an inventory valuation method, such as first in, first out (FIFO) or weighted average. In a perpetual system, the method is applied at every sale, so the cost of each shipment is set at that moment. In a periodic system, it is applied once at the end of the period to the final balance. That is why the result can differ between the two systems when prices change.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.inventorySystems.distribution.title:Which suits a distribution warehouse and sales vans?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.inventorySystems.distribution.p1:A distribution company moves hundreds of items between the main warehouse and its representatives' vans. If inventory is updated only at the end of the month, you will not know what is in each van or where a shortage came from. These companies are therefore best served by perpetual inventory connected to an ERP system, with periodic physical counts of vans and warehouses for reconciliation.`,
          ],
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.inventorySystems.distribution.p2a:The`,
            ' ',
            {
              link: {
                text: $localize`:@@blog.inventorySystems.vanSalesLink:van sales`,
                href: '/features/van-sales',
              },
            },
            ' ',
            $localize`:@@blog.inventorySystems.distribution.p2b:page treats each van as a separate warehouse with its own stock, and`,
            ' ',
            {
              link: {
                text: $localize`:@@blog.inventorySystems.inventoryLink:inventory visibility`,
                href: '/features/inventory-visibility',
              },
            },
            ' ',
            $localize`:@@blog.inventorySystems.distribution.p2c:lets the representative see what is available before committing to the customer, while F&O stays the official source of inventory data. Learn more on the`,
            ' ',
            {
              link: {
                text: $localize`:@@blog.inventorySystems.integrationLink:Dynamics 365 F&O integration page`,
                href: '/integration',
              },
            },
            '.',
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.inventorySystems.choose.title:How do you choose the right inventory system?`,
      blocks: [
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.inventorySystems.choose.p1:Go with perpetual inventory if any of the following applies to you:`,
          ],
        },
        {
          kind: 'list',
          items: [
            $localize`:@@blog.inventorySystems.choose.l1:You have more than one warehouse or distribution vans.`,
            $localize`:@@blog.inventorySystems.choose.l2:Your balance changes daily with dozens of movements.`,
            $localize`:@@blog.inventorySystems.choose.l3:You need to know the balance before accepting an order.`,
          ],
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.inventorySystems.choose.p2:Periodic inventory is enough if you have few items and limited movement. If you don't have a system that records movements yet, start with periodic inventory and switch once the system is in place.`,
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.inventorySystems.move.title:How do you move from periodic to perpetual inventory?`,
      blocks: [
        {
          kind: 'list',
          items: [
            $localize`:@@blog.inventorySystems.move.l1:Clean up the item list, units of measure, and current stock balances.`,
            $localize`:@@blog.inventorySystems.move.l2:Run a full physical count to become the opening balance in the new system.`,
            $localize`:@@blog.inventorySystems.move.l3:Record receipts, deliveries, transfers, and returns as they happen.`,
            $localize`:@@blog.inventorySystems.move.l4:Choose an inventory valuation method (FIFO or weighted average) and stick to it.`,
            $localize`:@@blog.inventorySystems.move.l5:Schedule weekly or monthly sample counts for reconciliation.`,
          ],
        },
        {
          kind: 'paragraph',
          content: [
            $localize`:@@blog.inventorySystems.more.p:For a deeper look at how the calculation method affects profit, read about`,
            ' ',
            { strong: $localize`:@@blog.inventorySystems.more.cogs:cost of goods sold` },
            ' ',
            $localize`:@@blog.inventorySystems.more.and:and `,
            { strong: $localize`:@@blog.inventorySystems.more.turnover:inventory turnover` },
            '.',
          ],
        },
        {
          kind: 'paragraph',
          content: [
            {
              strong: $localize`:@@blog.inventorySystems.cta:Do you want your representatives to see warehouse and van stock before every order? See DynaOps365.`,
            },
            ' ',
            {
              link: {
                text: $localize`:@@blog.inventorySystems.demoLink:Book a demo`,
                href: '/demo',
              },
            },
          ],
        },
      ],
    },
    {
      title: $localize`:@@blog.inventorySystems.faq.title:Frequently asked questions about periodic and perpetual inventory`,
      blocks: [{ kind: 'faq', items: FAQ_ITEMS }],
    },
  ],
  related: {
    title: $localize`:@@blog.related.title:Related articles`,
    posts: BLOG_CONTENT.posts.posts.filter((p) => p.href !== href),
  },
  footerCta: BLOG_CONTENT.footerCta,
};
