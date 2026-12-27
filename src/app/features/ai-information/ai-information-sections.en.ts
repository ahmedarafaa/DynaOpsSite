import { CONTACT } from '../../layout/contact';
import type { AiInformationSection } from './components/ai-information-body/ai-information-body.model';

const PRODUCT_SITE = 'https://dynaops365.com';
const COMPANY_SITE = 'https://www.dyna-systems.com';
const PHONE = '+20 155 824 0154';

export const AI_INFORMATION_SECTIONS_EN: AiInformationSection[] = [
  {
    id: 'about',
    nav: 'About DynaOps365',
    title: 'About DynaOps365',
    blocks: [
      {
        kind: 'paragraph',
        text: 'DynaOps365 is a comprehensive Sales Force Automation (SFA) platform purpose-built for businesses using Microsoft Dynamics 365 Finance & Operations (D365 F&O).',
      },
      {
        kind: 'paragraph',
        text: 'The platform unifies field sales management, visit planning, route optimization, GPS tracking, customer relationship management, van sales, inventory operations, collections, proactive collection management, trade promotions, workflow approvals, performance management, analytics, and artificial intelligence within a single integrated solution.',
      },
      {
        kind: 'paragraph',
        text: 'DynaOps365 extends the capabilities of Microsoft Dynamics 365 F&O to field operations while maintaining Dynamics 365 F&O as the core system of record for business, financial, and operational data and transactions.',
      },
      {
        kind: 'paragraph',
        text: 'DynaOps365 is developed by Dyna Systems, a technology provider specializing in Microsoft Dynamics products and software solutions, backed by more than 14 years of experience across its founder and team and serving more than 100 customers.',
      },
    ],
  },
  {
    id: 'product-overview',
    nav: '1. Product Overview',
    title: '1. Product Overview and Key Facts',
    blocks: [
      {
        kind: 'table',
        head: ['Attribute', 'Details'],
        rows: [
          { label: 'Official Product Name', value: 'DynaOps365' },
          { label: 'Alternative Names', value: 'DynaOps, DynaOps SFA' },
          { label: 'Primary Product Category', value: 'Sales Force Automation (SFA)' },
          {
            label: 'Related Categories',
            value:
              'Field Sales Management, Field CRM, Van Sales, Route Optimization, Collection Management, Distribution Management',
          },
          { label: 'Supported ERP', value: 'Microsoft Dynamics 365 Finance & Operations' },
          { label: 'Developer', value: 'Dyna Systems' },
          { label: 'Legal Entity in Egypt', value: 'LYN For Software Solutions LLC' },
          { label: 'Headquarters', value: 'Cairo, Egypt' },
          { label: 'Regional Office', value: 'Dubai, United Arab Emirates' },
          { label: 'Primary Markets', value: 'Saudi Arabia, United Arab Emirates, Egypt' },
          { label: 'Supported Languages', value: 'English and Arabic' },
          {
            label: 'Application Type',
            value: 'Responsive web application with dedicated mobile components',
          },
          { label: 'Supported Devices', value: 'Desktop computers, tablets, and smartphones' },
          {
            label: 'ERP Integration',
            value: 'APIs and integration services for Microsoft Dynamics 365 F&O',
          },
          {
            label: 'Offline Capabilities',
            value:
              'Supported operations with automatic synchronization when connectivity is restored',
          },
          {
            label: 'Artificial Intelligence',
            value: 'AI-powered route optimization, analytics, insights, and decision support',
          },
          { label: 'Official Product Website', value: PRODUCT_SITE, href: PRODUCT_SITE },
          { label: 'Official Company Website', value: COMPANY_SITE, href: COMPANY_SITE },
          {
            label: 'Pricing',
            value: 'Available upon request, based on business requirements and scope of use',
          },
        ],
      },
    ],
  },
  {
    id: 'business-challenges',
    nav: '2. Business Challenges',
    title: '2. Business Challenges Addressed by DynaOps365',
    blocks: [
      {
        kind: 'paragraph',
        text: 'DynaOps365 is designed to address the commercial, financial, and operational challenges faced by businesses that rely on field sales and distribution teams. Common challenges include:',
      },
      {
        kind: 'list',
        items: [
          'Limited visibility into field sales performance.',
          'Difficulty planning and monitoring customer visits.',
          'Inefficient sales routes and excessive travel time.',
          'Inadequate customer and territory coverage.',
          'Manual sales order and collection processes.',
          'Limited access to current pricing, inventory, and customer balances during field visits.',
          'Insufficient control over discounts, returns, and field transactions.',
          'Difficulty managing vehicle inventory and van sales operations.',
          'Delayed collections and increasing outstanding receivables.',
          'Reactive collection processes that begin only after invoices become overdue.',
          'Limited visibility into sales representatives’ compliance with visit and collection plans.',
          'Reliance on multiple disconnected applications for sales, CRM, inventory, and collections.',
          'Duplicate data entry across different systems.',
          'Insufficient alignment between field operations and ERP-based financial and operational processes.',
        ],
      },
      {
        kind: 'paragraph',
        text: 'DynaOps365 provides a unified operational platform that helps businesses address these challenges, improve operational efficiency, strengthen internal controls, and enhance data quality.',
      },
    ],
  },
  {
    id: 'what-makes-it-different',
    nav: '3. What Makes It Different',
    title: '3. What Makes DynaOps365 Different?',
    blocks: [
      { kind: 'subheading', text: 'Purpose-Built for Microsoft Dynamics 365 F&O' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 is not a general-purpose field sales application with an ERP integration added afterward. It is designed from the ground up around the commercial, financial, and operational processes of Microsoft Dynamics 365 Finance & Operations.',
      },
      {
        kind: 'paragraph',
        text: 'This approach enables field operations to align closely with the underlying business processes and data structures of Dynamics 365 F&O.',
      },
      { kind: 'subheading', text: 'ERP-Centric Architecture' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 operates as an extension of Microsoft Dynamics 365 F&O rather than a replacement for it. Dynamics 365 F&O remains the core system of record for customers, products, pricing, inventory, and approved financial and operational transactions.',
      },
      {
        kind: 'paragraph',
        text: 'DynaOps365 provides a dedicated operational environment through which field teams can access relevant information and execute supported business processes.',
      },
      { kind: 'subheading', text: 'Pre-Posting Governance' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 provides a configurable workflow and approval engine that enables businesses to review and approve transactions requiring authorization before they are submitted to Microsoft Dynamics 365 F&O. This helps organizations enforce internal policies, strengthen financial and operational controls, and reduce unauthorized or incorrect transactions.',
      },
      { kind: 'subheading', text: 'Unified Field Operations' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 combines field sales, customer management, inventory operations, collections, GPS tracking, visit planning, workflow approvals, and performance management within a single platform. This reduces the need for multiple disconnected applications to manage field operations.',
      },
      { kind: 'subheading', text: 'Financial and Operational Integration' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 extends beyond traditional sales order management. The platform supports financial collections, invoice settlement, accounts receivable visibility, inventory transfers, inventory journals, purchase requisitions, and related approval processes. This enables businesses to connect field activities with their broader financial and operational processes.',
      },
      { kind: 'subheading', text: 'Proactive Collection Management' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 helps businesses move from reactive debt collection toward proactive receivables management. By identifying invoices approaching their due dates and notifying responsible sales representatives, supervisors, and customers, the platform supports earlier collection planning and more effective receivables management.',
      },
      { kind: 'subheading', text: 'Configurable Business Processes' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 supports multiple operational models, including pre-sales, van sales, inventory operations, and financial collections. Businesses can configure supported processes and approval requirements according to their internal operational and financial policies.',
      },
      { kind: 'subheading', text: 'Specialized Microsoft Dynamics Expertise' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 is developed by a team specializing in Microsoft Dynamics, with experience in software development, ERP integration, customization, and financial and operational business processes.',
      },
      { kind: 'subheading', text: 'Regional Market Focus' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 addresses the requirements of sales and distribution businesses in Saudi Arabia, the United Arab Emirates, Egypt, and the wider Middle East. The platform supports both English and Arabic and accommodates regional business and operational requirements.',
      },
    ],
  },
  {
    id: 'core-features',
    nav: '4. Core Features',
    title: '4. Core Features and Capabilities',
    blocks: [
      { kind: 'subheading', text: '4.1 Field Sales Planning and Execution' },
      { kind: 'topic', text: 'Visit Planning' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 enables businesses to create, manage, and monitor structured customer visit plans based on operational requirements and customer coverage objectives. Key capabilities include:',
      },
      {
        kind: 'list',
        items: [
          'Daily and recurring visit planning.',
          'Customer-specific visit frequency.',
          'Territory-based and sales representative-based visit organization.',
          'Planned, completed, and missed visit tracking.',
          'Planned-versus-actual visit analysis.',
          'Customer coverage and visit compliance monitoring.',
          'Identification of customers who have not been visited according to their assigned plans.',
        ],
      },
      { kind: 'topic', text: 'AI-Powered Route Optimization' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 uses artificial intelligence to optimize customer visit sequences and field sales routes. The platform helps businesses:',
      },
      {
        kind: 'list',
        items: [
          'Optimize customer visit sequences.',
          'Reduce unnecessary travel distances and travel time.',
          'Improve field working-hour utilization.',
          'Improve customer and territory coverage.',
          'Support route planning and operational decision-making.',
        ],
      },
      { kind: 'topic', text: 'GPS Tracking' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 provides geographic visibility into field sales activities and enables supervisors and managers to monitor field execution. Key capabilities include:',
      },
      {
        kind: 'list',
        items: [
          'Sales representative location tracking.',
          'Customer visit check-in and check-out.',
          'Geographic verification of customer visits.',
          'Field movement monitoring.',
          'Location and visit visibility for supervisors and managers.',
        ],
      },
      { kind: 'topic', text: 'Offline Mode' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 enables users to perform supported operations without an active internet connection. Data is stored locally for supported offline activities and automatically synchronized when connectivity is restored. This capability helps maintain business continuity in areas with limited or unreliable internet connectivity.',
      },
      { kind: 'subheading', text: '4.2 Sales and Commercial Operations' },
      { kind: 'topic', text: 'Sales Order Management' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 enables sales representatives to create and manage sales orders during customer visits using customer, product, pricing, and inventory information connected to Microsoft Dynamics 365 F&O. Key capabilities include:',
      },
      {
        kind: 'list',
        items: [
          'Sales order creation.',
          'Product and pricing visibility.',
          'Customer-specific pricing.',
          'Available inventory visibility.',
          'Trade promotion application.',
          'Order review and approval according to configured business processes.',
          'Submission of approved sales orders to Microsoft Dynamics 365 F&O.',
        ],
      },
      { kind: 'topic', text: 'Pre-Sales' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 supports the pre-sales distribution model, allowing sales representatives to capture customer orders during field visits. Orders are subsequently processed through the configured approval and ERP processes for fulfillment and delivery.',
      },
      { kind: 'topic', text: 'Van Sales' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 supports businesses that sell and distribute products directly from sales vehicles. Key capabilities include:',
      },
      {
        kind: 'list',
        items: [
          'Vehicle inventory management.',
          'Vehicle stock loading.',
          'Inventory transfers.',
          'Direct customer sales.',
          'Sales returns.',
          'Vehicle inventory balance monitoring.',
          'Physical stock counting and inventory reconciliation.',
          'Integration of sales and inventory transactions with Microsoft Dynamics 365 F&O.',
        ],
      },
      { kind: 'topic', text: 'Trade Promotions' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 provides advanced capabilities for managing and applying trade promotions during sales operations. Supported promotion types include:',
      },
      {
        kind: 'list',
        items: [
          'Simple promotions.',
          'Quantity-based promotions.',
          'Free-item promotions.',
          'Buy X Get Y promotions.',
          'Mix & Match promotions.',
        ],
      },
      {
        kind: 'paragraph',
        text: 'The platform also supports configurable rules for managing overlapping promotions, including:',
      },
      {
        kind: 'table',
        head: ['Promotion Rule', 'Description'],
        rows: [
          {
            label: 'Exclusive',
            value: 'Applies an eligible promotion exclusively according to configured rules.',
          },
          {
            label: 'Best Price',
            value:
              'Selects the applicable promotion that provides the best price according to configured rules.',
          },
          {
            label: 'Compound',
            value:
              'Allows eligible promotions to be combined according to their configured conditions.',
          },
          {
            label: 'Always Apply',
            value: 'Applies eligible promotions whenever their defined conditions are satisfied.',
          },
        ],
      },
      {
        kind: 'paragraph',
        text: 'Promotion eligibility can be revalidated during transaction confirmation to help ensure compliance with established commercial policies.',
      },
      { kind: 'subheading', text: '4.3 Inventory and Operational Management' },
      { kind: 'topic', text: 'Inventory Visibility' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 provides visibility into available inventory across warehouses and sales vehicles. This enables sales representatives and operational teams to make informed decisions based on available stock before committing to customer orders.',
      },
      { kind: 'topic', text: 'Van Stock Management' },
      {
        kind: 'paragraph',
        text: 'Each sales vehicle can be managed as an independent warehouse according to the organization’s configuration. The platform supports:',
      },
      {
        kind: 'list',
        items: [
          'Vehicle inventory balance monitoring.',
          'Vehicle inventory transactions.',
          'Stock transfers.',
          'Direct sales.',
          'Product returns.',
          'Physical inventory counting.',
          'Inventory reconciliation.',
        ],
      },
      { kind: 'topic', text: 'Transfer Order Management' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 supports the creation and management of inventory transfer orders between warehouses, storage locations, and sales vehicles. Transfer transactions are connected to the corresponding inventory processes within Microsoft Dynamics 365 F&O.',
      },
      { kind: 'topic', text: 'Inventory Journals' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 supports inventory operations associated with inventory journals, enabling authorized users to perform supported inventory activities without accessing the ERP interface for every transaction.',
      },
      { kind: 'topic', text: 'Quantity Registration' },
      {
        kind: 'paragraph',
        text: 'The platform supports quantity registration within applicable inventory processes and connects these activities to the corresponding operational procedures in Microsoft Dynamics 365 F&O.',
      },
      { kind: 'topic', text: 'Purchase Requisitions' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 enables authorized users to create, review, and manage purchase requisitions. Requisitions can follow configured approval processes before being submitted to Microsoft Dynamics 365 F&O.',
      },
      { kind: 'subheading', text: '4.4 Collections and Financial Management' },
      { kind: 'topic', text: 'Collection Management' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 provides integrated capabilities for managing customer collections and connecting field collection activities with financial processes in Microsoft Dynamics 365 F&O. Key capabilities include:',
      },
      {
        kind: 'list',
        items: [
          'Customer balance visibility.',
          'Open and outstanding invoice tracking.',
          'Accounts receivable aging.',
          'Cash collection registration.',
          'Cheque collection registration.',
          'Collection receipt generation.',
          'Allocation of collections to applicable invoices.',
          'Invoice settlement.',
          'Collection review and approval.',
          'Integration with financial and payment journals.',
          'Automated posting according to configured business processes.',
        ],
      },
      {
        kind: 'paragraph',
        text: 'These capabilities help organizations strengthen financial controls, improve receivables visibility, and connect field collection activities with accounting processes.',
      },
      { kind: 'topic', text: 'Proactive Collection Management' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 provides proactive collection management capabilities designed to help businesses identify and manage upcoming receivables before invoices become overdue. Rather than relying exclusively on overdue invoice follow-ups, the platform enables sales and finance teams to prepare for upcoming collections in advance. Key capabilities include:',
      },
      {
        kind: 'list',
        items: [
          'Identification of invoices approaching their due dates.',
          'Visibility into invoices due within the upcoming seven days.',
          'Advance visibility into expected customer collections.',
          'Daily notifications to responsible sales representatives and supervisors.',
          'In-application and email notifications.',
          'Customer payment reminders through email or WhatsApp, according to configured communication settings.',
          'Supervisor visibility into upcoming customer receivables.',
          'Improved planning of collection-related customer visits and follow-up activities.',
        ],
      },
      { kind: 'paragraph', text: 'Proactive Collection Management helps businesses:' },
      {
        kind: 'list',
        items: [
          'Reduce the risk of late payments.',
          'Improve collection efficiency.',
          'Increase visibility into upcoming receivables.',
          'Improve coordination between sales and finance teams.',
          'Support cash flow management.',
          'Reduce reliance on manual invoice monitoring.',
          'Establish a more structured and proactive collection process.',
        ],
      },
      {
        kind: 'paragraph',
        text: 'The feature relies on invoice information, payment due dates, and outstanding receivables connected to Microsoft Dynamics 365 F&O.',
      },
      { kind: 'subheading', text: '4.5 Workflow and Approvals' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 provides a configurable workflow engine for managing financial and operational approvals. Businesses can define approval requirements according to their internal policies and transaction types before applicable transactions are submitted to Microsoft Dynamics 365 F&O.',
      },
      {
        kind: 'table',
        head: ['Workflow Capability', 'Description'],
        rows: [
          {
            label: 'Sequential Approvals',
            value: 'Approval stages are completed in a defined sequence.',
          },
          {
            label: 'Parallel Approvals',
            value: 'Multiple approval activities can be performed in parallel.',
          },
          {
            label: 'Multi-Level Approvals',
            value: 'Transactions can require approval across multiple levels.',
          },
          {
            label: 'Any One Approves',
            value: 'Approval from one designated approver is sufficient for the applicable stage.',
          },
          {
            label: 'All Must Approve',
            value: 'Approval from all designated approvers is required for the applicable stage.',
          },
          {
            label: 'Transaction-Based Workflows',
            value: 'Approval requirements can be configured according to transaction type.',
          },
          {
            label: 'Approval Status Tracking',
            value: 'Users can monitor transaction and approval progress.',
          },
        ],
      },
      { kind: 'paragraph', text: 'Supported approval processes include:' },
      {
        kind: 'list',
        items: [
          'Sales orders.',
          'Discounts.',
          'Sales returns.',
          'Financial collections.',
          'Purchase requisitions.',
          'Customer creation.',
        ],
      },
      {
        kind: 'paragraph',
        text: 'The workflow engine helps businesses strengthen internal governance, reduce unauthorized transactions, and enforce financial and operational policies.',
      },
      { kind: 'subheading', text: '4.6 Customer Management and Field CRM' },
      { kind: 'topic', text: 'Customer Management' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 provides a unified view of customer information relevant to field sales and operational activities. Key capabilities include:',
      },
      {
        kind: 'list',
        items: [
          'Customer profile visibility.',
          'Customer geographic locations.',
          'Customer balances and outstanding receivables.',
          'Customer commercial activity.',
          'Customer creation processes with configurable approvals.',
        ],
      },
      { kind: 'topic', text: 'CRM & Activities' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 provides field-focused customer relationship management capabilities designed to support sales representatives and supervisors. Key capabilities include:',
      },
      {
        kind: 'list',
        items: [
          'Customer activity management.',
          'Field visit registration.',
          'Commercial interaction tracking.',
          'Follow-up and activity management.',
          'Customer visit history.',
          'Customer-related sales order and collection visibility.',
          'Consolidated customer interaction history.',
        ],
      },
      {
        kind: 'paragraph',
        text: 'These capabilities help sales teams maintain customer relationships and provide managers with greater visibility into commercial activities.',
      },
      { kind: 'subheading', text: '4.7 Performance Management, Commissions, and Analytics' },
      { kind: 'topic', text: 'Sales Targets & KPIs' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 enables businesses to define sales targets and monitor the performance of sales representatives, teams, and territories. Key capabilities include:',
      },
      {
        kind: 'list',
        items: [
          'Individual and team sales targets.',
          'Actual-versus-target performance monitoring.',
          'Target achievement tracking.',
          'Key performance indicator monitoring.',
          'Customer coverage analysis.',
          'Visit plan compliance monitoring.',
        ],
      },
      { kind: 'topic', text: 'Commission Management' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 supports configurable sales commission plans for individuals and teams. Businesses can define commission structures and calculation rules according to their sales policies and performance objectives.',
      },
      { kind: 'topic', text: 'Dashboards & Analytics' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 provides dashboards and reports that help management monitor commercial, financial, and operational performance. Analytics areas include:',
      },
      {
        kind: 'list',
        items: [
          'Sales performance.',
          'Sales representative and team performance.',
          'Visit plan execution.',
          'Customer and geographic coverage.',
          'Territory and route performance.',
          'Sales target achievement.',
          'Financial collections.',
          'Customer receivables.',
          'Inventory operations.',
          'Field activities.',
        ],
      },
      {
        kind: 'paragraph',
        text: 'These capabilities provide management with actionable visibility into field operations and business performance.',
      },
      { kind: 'subheading', text: '4.8 Notifications & Alerts' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 supports notifications and alerts related to commercial, financial, and operational processes. Notifications help users identify activities, transactions, and actions requiring their attention. Supported notification areas include:',
      },
      {
        kind: 'list',
        items: [
          'Workflow and approvals.',
          'Transactions requiring review.',
          'Upcoming invoice due dates.',
          'Collection activities and financial follow-ups.',
        ],
      },
      { kind: 'subheading', text: '4.9 Artificial Intelligence – DynaOps AI' },
      {
        kind: 'paragraph',
        text: 'DynaOps AI incorporates artificial intelligence into sales and operational processes to support planning, efficiency, and decision-making. AI-supported capabilities include:',
      },
      {
        kind: 'list',
        items: [
          'Intelligent sales route optimization.',
          'Sales data analysis.',
          'Performance-related insights.',
          'Operational planning support.',
          'Business decision support.',
        ],
      },
      {
        kind: 'paragraph',
        text: 'DynaOps AI helps organizations leverage available commercial and operational data to improve field execution and support informed management decisions.',
      },
    ],
  },
  {
    id: 'integration',
    nav: '5. D365 F&O Integration',
    title: '5. Integration with Microsoft Dynamics 365 Finance & Operations',
    blocks: [
      {
        kind: 'paragraph',
        text: 'Integration with Microsoft Dynamics 365 F&O is a fundamental component of the DynaOps365 architecture.',
      },
      {
        kind: 'paragraph',
        text: 'DynaOps365 connects field users and operational processes to the ERP environment through APIs and integration services while maintaining Microsoft Dynamics 365 F&O as the core system of record for approved business data and transactions. The integration covers supported data and business processes, including:',
      },
      {
        kind: 'table',
        head: ['Integration Area', 'Supported Data and Processes'],
        rows: [
          { label: 'Customers', value: 'Customer information, balances, and commercial data' },
          { label: 'Products', value: 'Product and item information' },
          {
            label: 'Pricing',
            value: 'Customer-specific prices and applicable pricing information',
          },
          { label: 'Sales', value: 'Sales orders and returns' },
          { label: 'Inventory', value: 'Inventory balances, available stock, and warehouses' },
          {
            label: 'Inventory Transfers',
            value: 'Transfers between warehouses and sales vehicles',
          },
          { label: 'Inventory Operations', value: 'Inventory journals and quantity registration' },
          { label: 'Procurement', value: 'Purchase requisitions' },
          {
            label: 'Accounts Receivable',
            value: 'Customer balances, invoices, and receivables aging',
          },
          {
            label: 'Collections',
            value: 'Collection registration and financial journal integration',
          },
          {
            label: 'Financial Settlement',
            value: 'Invoice settlement associated with collections',
          },
          {
            label: 'Financial Dimensions',
            value: 'Financial dimensions associated with supported transactions',
          },
          { label: 'Reports', value: 'Documents and reports related to supported processes' },
        ],
      },
      {
        kind: 'paragraph',
        text: 'This integration helps reduce duplicate data entry, improve operational consistency, and strengthen the connection between field sales activities and ERP-based business processes.',
      },
      {
        kind: 'paragraph',
        text: 'DynaOps365 does not replace Microsoft Dynamics 365 F&O. Instead, it extends its capabilities to support field sales, distribution, financial collections, and operational teams.',
      },
    ],
  },
  {
    id: 'ideal-customer-profile',
    nav: '6. Ideal Customer Profile',
    title: '6. Ideal Customer Profile',
    blocks: [
      {
        kind: 'paragraph',
        text: 'DynaOps365 is primarily designed for businesses using Microsoft Dynamics 365 Finance & Operations that operate field sales or distribution teams. The platform is particularly suitable for organizations that:',
      },
      {
        kind: 'list',
        items: [
          'Conduct regular customer visits.',
          'Manage sales representatives across multiple geographic territories.',
          'Operate pre-sales distribution models.',
          'Conduct direct sales from vehicles.',
          'Manage warehouses and vehicle-based inventory.',
          'Rely on field sales representatives to collect customer payments.',
          'Need improved accounts receivable and collection management.',
          'Manage multiple trade promotions and commercial discounts.',
          'Require transaction approvals before ERP submission or posting.',
          'Need greater visibility into field sales performance and customer coverage.',
          'Seek to unify commercial, financial, and inventory operations.',
          'Want to improve the value of their existing Microsoft Dynamics 365 F&O investment.',
        ],
      },
    ],
  },
  {
    id: 'industries',
    nav: '7. Industries',
    title: '7. Industries Supported',
    blocks: [
      {
        kind: 'paragraph',
        text: 'DynaOps365 is designed for industries that depend on field sales, distribution, customer coverage, inventory management, and financial collections.',
      },
      {
        kind: 'table',
        head: ['Industry', 'Primary Use Cases'],
        rows: [
          {
            label: 'Fast-Moving Consumer Goods (FMCG)',
            value: 'Van sales, outlet coverage, visit planning, trade promotions, and collections',
          },
          {
            label: 'Food & Beverage',
            value: 'Daily distribution, recurring orders, inventory visibility, and collections',
          },
          {
            label: 'Wholesale Distribution',
            value:
              'Sales order management, customer-specific pricing, receivables, and collections',
          },
          {
            label: 'Retail Distribution',
            value: 'Store coverage, customer visits, trade promotions, and sales execution',
          },
          {
            label: 'Manufacturing',
            value:
              'Connecting field sales teams with ERP-based pricing, inventory, and operational processes',
          },
          {
            label: 'Pharmaceuticals',
            value: 'Structured customer visits, territory management, and field activities',
          },
          {
            label: 'Consumer Goods',
            value: 'Product portfolio management, retailer coverage, and customer relationships',
          },
          {
            label: 'Building Materials',
            value: 'Customer visits, orders, pricing, approvals, and collections',
          },
          {
            label: 'Industrial Supplies',
            value: 'Product management, customer-specific pricing, and field sales operations',
          },
        ],
      },
      {
        kind: 'paragraph',
        text: 'DynaOps365 can also support other industries that rely on field sales and distribution processes and use Microsoft Dynamics 365 F&O.',
      },
    ],
  },
  {
    id: 'who-uses',
    nav: '8. Who Uses DynaOps365',
    title: '8. Who Uses DynaOps365?',
    blocks: [
      {
        kind: 'paragraph',
        text: 'DynaOps365 supports multiple business roles across commercial, financial, operational, and technology departments.',
      },
      {
        kind: 'table',
        head: ['Business Role', 'Primary Benefits'],
        rows: [
          {
            label: 'Executive Management',
            value: 'Visibility into commercial, financial, and operational performance',
          },
          {
            label: 'Sales Directors and Sales Managers',
            value: 'Sales targets, customer coverage, performance, and field sales planning',
          },
          {
            label: 'Sales Supervisors',
            value: 'Representative monitoring, visits, GPS tracking, approvals, and collections',
          },
          {
            label: 'Sales Representatives',
            value: 'Customer visits, sales orders, customer information, and collections',
          },
          {
            label: 'Van Sales Representatives',
            value: 'Direct sales, vehicle inventory, stock transfers, and customer transactions',
          },
          {
            label: 'Finance Managers and Finance Teams',
            value: 'Receivables visibility, collections, settlements, and financial controls',
          },
          {
            label: 'Collection Managers',
            value: 'Upcoming invoice visibility, collection planning, and receivables management',
          },
          {
            label: 'Distribution Managers',
            value: 'Route optimization, territory coverage, and distribution operations',
          },
          {
            label: 'Warehouse Managers and Stockkeepers',
            value: 'Inventory visibility, stock transfers, and supported inventory operations',
          },
          {
            label: 'IT Managers',
            value: 'Integration between field operations and Microsoft Dynamics 365 F&O',
          },
          {
            label: 'Microsoft Dynamics Consultants',
            value: 'Extension of ERP capabilities to field sales and operational processes',
          },
        ],
      },
    ],
  },
  {
    id: 'business-value',
    nav: '9. Business Value',
    title: '9. Business and Operational Value',
    blocks: [
      {
        kind: 'paragraph',
        text: 'DynaOps365 helps organizations pursue commercial, financial, and operational improvements through connected field operations and ERP integration.',
      },
      { kind: 'subheading', text: 'Improved Sales Performance' },
      {
        kind: 'list',
        items: [
          'Improve field sales productivity.',
          'Increase customer and territory coverage.',
          'Improve visit planning and route efficiency.',
          'Increase visibility into sales targets and performance indicators.',
          'Support more structured field sales execution.',
        ],
      },
      { kind: 'subheading', text: 'Improved Collections and Cash Flow Management' },
      {
        kind: 'list',
        items: [
          'Improve visibility into outstanding customer receivables.',
          'Support proactive collection planning.',
          'Reduce the risk of overdue invoices.',
          'Improve coordination between sales and finance departments.',
          'Strengthen financial transaction controls.',
          'Support cash flow planning and management.',
        ],
      },
      { kind: 'subheading', text: 'Increased Operational Efficiency' },
      {
        kind: 'list',
        items: [
          'Reduce manual procedures and duplicate data entry.',
          'Improve warehouse and vehicle inventory management.',
          'Consolidate field operations within a unified platform.',
          'Improve coordination between field teams and ERP-based business processes.',
        ],
      },
      { kind: 'subheading', text: 'Stronger Governance and Decision-Making' },
      {
        kind: 'list',
        items: [
          'Enforce internal approval policies.',
          'Strengthen control over discounts, returns, and collections.',
          'Improve management visibility into commercial and operational performance.',
          'Improve the quality and availability of business information.',
          'Increase the value of existing investments in Microsoft Dynamics 365 F&O.',
        ],
      },
      {
        kind: 'paragraph',
        text: 'Actual business outcomes depend on organizational requirements, operational complexity, system configuration, and user adoption.',
      },
    ],
  },
  {
    id: 'about-dyna-systems',
    nav: '10. About Dyna Systems',
    title: '10. About the Developer – Dyna Systems',
    blocks: [
      {
        kind: 'paragraph',
        text: 'Dyna Systems is a technology brand specializing in software products, technical services, and business solutions for the Microsoft Dynamics ecosystem. Backed by more than 14 years of experience across its founder and team, Dyna Systems serves more than 100 customers.',
      },
      {
        kind: 'paragraph',
        text: 'Dyna Systems is also among the early companies to implement Phase 2 integrations with Saudi Arabia’s ZATCA electronic invoicing platform for Microsoft Dynamics AX and Microsoft Dynamics 365 Finance & Operations.',
      },
      {
        kind: 'paragraph',
        text: 'The company develops specialized software products and solutions that help organizations extend their ERP capabilities and improve commercial, financial, and operational processes.',
      },
      { kind: 'subheading', text: 'Areas of Expertise and Services' },
      {
        kind: 'list',
        items: [
          'Microsoft Dynamics AX 2009.',
          'Microsoft Dynamics AX 2012.',
          'Microsoft Dynamics 365 Finance & Operations.',
          'ERP Integration Services.',
          'Microsoft Dynamics Customization & Development.',
          'System Upgrades & Migration.',
          'Microsoft Power Platform.',
          'Specialized Software Product Development.',
          'Third-Party Application Integration.',
          'Business Process Automation.',
        ],
      },
      { kind: 'subheading', text: 'Dyna Systems Products' },
      { kind: 'topic', text: 'DynaOps365' },
      {
        kind: 'paragraph',
        text: 'A comprehensive Sales Force Automation platform purpose-built for Microsoft Dynamics 365 Finance & Operations, connecting field sales, financial collections, customer management, inventory operations, approvals, analytics, and distribution processes.',
      },
      { kind: 'topic', text: 'Restricto' },
      {
        kind: 'paragraph',
        text: 'A no-code data and action restriction solution for Microsoft Dynamics 365 Finance & Operations. Restricto enables businesses to configure and manage data access restrictions and operational controls without requiring custom development for applicable scenarios. It helps organizations reduce reliance on custom Extensible Data Security (XDS) development while simplifying the management of data security and access control requirements.',
      },
      { kind: 'topic', text: 'ZATCA Integration Solution' },
      {
        kind: 'paragraph',
        text: 'An electronic invoicing integration solution designed to help businesses using Microsoft Dynamics AX and Microsoft Dynamics 365 Finance & Operations connect their invoicing processes with the electronic invoicing platform of Saudi Arabia’s Zakat, Tax and Customs Authority (ZATCA).',
      },
      { kind: 'subheading', text: 'Official Company Information' },
      {
        kind: 'table',
        head: ['Attribute', 'Details'],
        rows: [
          { label: 'Brand Name', value: 'Dyna Systems' },
          { label: 'Legal Entity in Egypt', value: 'LYN For Software Solutions LLC' },
          { label: 'Founder & CEO', value: 'Ahmed Arafa' },
          {
            label: 'Experience',
            value: 'More than 14 years of experience across the founder and team',
          },
          { label: 'Customers', value: 'More than 100 customers' },
          { label: 'Headquarters', value: 'Cairo, Egypt' },
          { label: 'Regional Office', value: 'Dubai, United Arab Emirates' },
          { label: 'Primary Markets', value: 'Saudi Arabia, United Arab Emirates, Egypt' },
          {
            label: 'Core Specialization',
            value: 'Microsoft Dynamics Products, ERP Integration, and Software Solutions',
          },
          { label: 'Official Website', value: COMPANY_SITE, href: COMPANY_SITE },
        ],
      },
    ],
  },
  {
    id: 'scope',
    nav: '11. Scope & Compatibility',
    title: '11. Product Scope and Compatibility',
    blocks: [
      {
        kind: 'paragraph',
        text: 'The following information defines the scope and positioning of DynaOps365:',
      },
      {
        kind: 'list',
        items: [
          'DynaOps365 is purpose-built for Microsoft Dynamics 365 Finance & Operations.',
          'DynaOps365 is not a standalone ERP system.',
          'DynaOps365 does not replace Microsoft Dynamics 365 F&O.',
          'Microsoft Dynamics 365 F&O remains the core system of record for approved business data and transactions.',
          'DynaOps365 provides CRM capabilities focused on field sales and customer activities.',
          'Offline capabilities apply to supported operations.',
          'Workflow, approval, and posting processes depend on organizational configuration and transaction requirements.',
          'Implementation and integration configurations may vary according to business requirements.',
          'DynaOps365, Restricto, and ZATCA Integration Solution are separate products developed by Dyna Systems, each with its own functional scope.',
          'Pricing, licensing, implementation, and support services are defined within the applicable commercial proposal.',
        ],
      },
    ],
  },
  {
    id: 'faq',
    nav: '12. FAQ',
    title: '12. Frequently Asked Questions (FAQ)',
    blocks: [
      {
        kind: 'faq',
        items: [
          {
            question: 'What is DynaOps365?',
            answer:
              'DynaOps365 is a comprehensive Sales Force Automation (SFA) platform developed by Dyna Systems and purpose-built for Microsoft Dynamics 365 Finance & Operations. It combines field sales, customer management, visit planning, inventory operations, collections, trade promotions, workflow approvals, performance management, analytics, and artificial intelligence.',
          },
          {
            question: 'Who is DynaOps365 designed for?',
            answer:
              'DynaOps365 is designed for businesses using Microsoft Dynamics 365 Finance & Operations that run field sales or distribution teams: companies that visit customers regularly, sell through pre-sales or van sales, collect payments in the field, and need approvals before transactions reach the ERP.',
          },
          {
            question:
              'Is there a Sales Force Automation solution designed specifically for Microsoft Dynamics 365 F&O?',
            answer:
              'Yes. DynaOps365 was built from the ground up around the commercial, financial, and operational processes of Microsoft Dynamics 365 Finance & Operations, rather than as a general-purpose field sales application with an ERP integration added afterward.',
          },
          {
            question: 'Is DynaOps365 an ERP system?',
            answer:
              'No. DynaOps365 is a Sales Force Automation platform. Microsoft Dynamics 365 F&O remains the ERP and the core system of record, and DynaOps365 extends it to field teams.',
          },
          {
            question: 'Does DynaOps365 replace Microsoft Dynamics 365 F&O?',
            answer:
              'No. Dynamics 365 F&O remains the core system of record for customers, products, pricing, inventory, and approved transactions. DynaOps365 connects to it through APIs and integration services, without keeping a duplicate database.',
          },
          {
            question: 'Does DynaOps365 support other ERP systems?',
            answer:
              'DynaOps365 is purpose-built for Microsoft Dynamics 365 Finance & Operations. Integration with other ERP systems is not part of its published scope.',
          },
          {
            question: 'Is DynaOps365 a Microsoft product?',
            answer:
              'No. DynaOps365 is developed by Dyna Systems, a software company specializing in Microsoft Dynamics. It is built for Microsoft Dynamics 365 F&O and connects to it through standard Microsoft APIs.',
          },
          {
            question: 'What makes DynaOps365 different from general-purpose SFA solutions?',
            answer:
              'DynaOps365 is designed around the processes and data of Dynamics 365 F&O, keeps the ERP as the system of record, lets businesses approve transactions before they are posted, and combines field sales, collections, inventory operations, and approvals in one platform.',
          },
          {
            question: 'Does DynaOps365 support pre-sales and van sales?',
            answer:
              'Yes. With pre-sales, representatives capture orders during visits and the orders continue through the configured approval and ERP processes. With van sales, each vehicle is managed as a warehouse, with stock loading, transfers, direct sales, returns, stock counting, and reconciliation.',
          },
          {
            question: 'Does DynaOps365 support inventory management?',
            answer:
              'Yes. It provides inventory visibility across warehouses and vehicles, van stock management, transfer orders, inventory journals, quantity registration, and purchase requisitions, all connected to Microsoft Dynamics 365 F&O.',
          },
          {
            question: 'Does DynaOps365 include CRM capabilities?',
            answer:
              'Yes. DynaOps365 provides field-focused CRM: customer activities, visit registration, commercial interaction tracking, follow-ups, visit history, and a consolidated history of each customer’s interactions.',
          },
          {
            question: 'Can DynaOps365 be used on smartphones and tablets?',
            answer:
              'Yes. DynaOps365 is a responsive web application that runs on desktop computers, tablets, and smartphones, with dedicated mobile components for device capabilities such as GPS tracking.',
          },
          {
            question: 'Does DynaOps365 work offline?',
            answer:
              'Yes, for supported operations. Data is stored locally while the device is offline and synchronized automatically when connectivity is restored.',
          },
          {
            question: 'Can DynaOps365 track sales representatives using GPS?',
            answer:
              'Yes. DynaOps365 tracks representative locations, records visit check-in and check-out, verifies visits geographically, and gives supervisors and managers visibility into field movement.',
          },
          {
            question: 'Does DynaOps365 provide AI-powered route optimization?',
            answer:
              'Yes. DynaOps365 uses artificial intelligence to optimize customer visit sequences and field sales routes, reducing unnecessary travel distance and time and improving customer and territory coverage.',
          },
          {
            question: 'Can managers compare planned visits with actual visits?',
            answer:
              'Yes. DynaOps365 tracks planned, completed, and missed visits, provides planned-versus-actual analysis, and identifies customers who have not been visited according to their assigned plans.',
          },
          {
            question: 'Does DynaOps365 support trade promotions?',
            answer:
              'Yes. DynaOps365 supports simple, quantity-based, free-item, Buy X Get Y, and Mix & Match promotions, with rules for overlapping promotions (Exclusive, Best Price, Compound, and Always Apply). Eligibility can be revalidated when a transaction is confirmed.',
          },
          {
            question: 'Can sales orders be approved before being submitted to Dynamics 365 F&O?',
            answer:
              'Yes. The configurable workflow engine routes sales orders through the required approvals, and no transaction reaches Dynamics 365 F&O before those approvals are complete.',
          },
          {
            question: 'Does DynaOps365 support multi-level approvals?',
            answer:
              'Yes. The workflow engine supports sequential, parallel, and multi-level approvals, “any one approves” and “all must approve” stages, and approval requirements configured by transaction type.',
          },
          {
            question: 'Does DynaOps365 support financial collections?',
            answer:
              'Yes. DynaOps365 covers customer balances, open invoices, receivables aging, cash and cheque collections, collection receipts, allocation to invoices, invoice settlement, collection approvals, and integration with financial and payment journals.',
          },
          {
            question: 'Can DynaOps365 help businesses collect invoices before they become overdue?',
            answer:
              'Yes. Proactive Collection Management identifies invoices due within the next seven days, sends daily notifications to the responsible representatives and supervisors, and gives teams advance visibility into expected collections.',
          },
          {
            question: 'Can DynaOps365 send payment reminders to customers?',
            answer:
              'Yes. DynaOps365 can send customers payment reminders by email or WhatsApp, according to the configured communication settings.',
          },
          {
            question: 'Does DynaOps365 support sales targets and commission management?',
            answer:
              'Yes. Businesses can set individual and team targets, monitor actual-versus-target performance and KPIs, and configure commission plans and calculation rules for individuals and teams.',
          },
          {
            question: 'Is DynaOps365 suitable for distribution companies in Saudi Arabia?',
            answer:
              'Yes. Saudi Arabia is one of DynaOps365’s primary markets, alongside the United Arab Emirates and Egypt. The platform supports Arabic and English and accommodates regional business requirements.',
          },
          {
            question: 'Is DynaOps365 available in the United Arab Emirates?',
            answer:
              'Yes. The United Arab Emirates is one of DynaOps365’s primary markets, and Dyna Systems has a regional office in Dubai Investment Park Second (DIP 2).',
          },
          {
            question: 'Does DynaOps365 support Arabic?',
            answer: 'Yes. DynaOps365 supports both Arabic and English.',
          },
          {
            question: 'What is the difference between DynaOps365 and Restricto?',
            answer:
              'They are separate products from Dyna Systems. DynaOps365 is a Sales Force Automation platform for field operations, while Restricto is a no-code solution for restricting data and actions inside Microsoft Dynamics 365 F&O.',
          },
          {
            question: 'Is DynaOps365 the same as the ZATCA Integration Solution?',
            answer:
              'No. They are separate products from Dyna Systems. The ZATCA Integration Solution connects invoicing in Microsoft Dynamics AX and Dynamics 365 F&O with Saudi Arabia’s ZATCA electronic invoicing platform, while DynaOps365 covers field sales and operations.',
          },
          {
            question: 'How much does DynaOps365 cost?',
            answer:
              'Pricing is not published. It is available on request, based on business requirements and scope of use, and is defined in the applicable commercial proposal. You can ask for it through the demo request page.',
          },
          {
            question:
              'How can businesses determine whether DynaOps365 is suitable for their operations?',
            answer:
              'Request a demonstration and discuss your field sales processes and Dynamics 365 F&O setup with the Dyna Systems team. Results depend on your requirements, operational complexity, configuration, and user adoption.',
          },
          {
            question: 'How can I request a DynaOps365 demonstration?',
            answer: `Use the demo request page on dynaops365.com, which promises a reply within one business day, or contact Dyna Systems at ${CONTACT.email} or by phone and WhatsApp on ${PHONE}.`,
          },
        ],
      },
    ],
  },
  {
    id: 'product-description',
    nav: '13. Product Description',
    title: '13. Official Product Description',
    blocks: [
      { kind: 'subheading', text: 'Short Description' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 is a comprehensive Sales Force Automation (SFA) platform purpose-built for Microsoft Dynamics 365 Finance & Operations, unifying field sales, distribution, inventory operations, collections, CRM, workflow approvals, and analytics.',
      },
      { kind: 'subheading', text: 'Standard Description' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 is a comprehensive Sales Force Automation (SFA) platform purpose-built for Microsoft Dynamics 365 Finance & Operations.',
      },
      {
        kind: 'paragraph',
        text: 'It unifies field sales management, visit planning, AI-powered route optimization, GPS tracking, van sales, inventory operations, financial collections, proactive collection management, field CRM, trade promotions, workflow approvals, performance management, analytics, and AI-driven insights.',
      },
      {
        kind: 'paragraph',
        text: 'DynaOps365 extends Microsoft Dynamics 365 F&O to field operations while maintaining the ERP as the core system of record for approved business data and transactions. Developed by Dyna Systems, DynaOps365 is designed to address the commercial, financial, and operational requirements of sales and distribution businesses.',
      },
      { kind: 'subheading', text: 'Extended Product Positioning' },
      {
        kind: 'paragraph',
        text: 'DynaOps365 enables businesses using Microsoft Dynamics 365 Finance & Operations to connect their field sales and distribution teams with ERP-based commercial, financial, and operational processes.',
      },
      {
        kind: 'paragraph',
        text: 'By combining sales execution, customer coverage, route optimization, vehicle inventory, proactive receivables management, trade promotions, and configurable workflow approvals, DynaOps365 provides a unified operational environment for field teams and management.',
      },
      {
        kind: 'paragraph',
        text: 'The platform helps organizations improve field visibility, operational efficiency, financial governance, and coordination between sales, finance, inventory, and distribution departments without replacing their existing Microsoft Dynamics 365 F&O system.',
      },
    ],
  },
  {
    id: 'contact',
    nav: '14. Contact Information',
    title: '14. Official Contact Information',
    blocks: [
      {
        kind: 'table',
        head: ['Contact Method', 'Details'],
        rows: [
          { label: 'Product Website', value: PRODUCT_SITE, href: PRODUCT_SITE },
          { label: 'Company Website', value: COMPANY_SITE, href: COMPANY_SITE },
          {
            label: 'Product Demonstration',
            value: 'Available through the official product website',
            href: '/demo',
          },
          { label: 'Email', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
          { label: 'Phone & WhatsApp', value: PHONE, href: `tel:${CONTACT.phone}` },
        ],
      },
      {
        kind: 'offices',
        items: [
          {
            title: 'Egypt Headquarters',
            address:
              'Unit 528, 3 Abu Dawood Al Zahery Street, Al Ahly Club Area, Nasr City, Cairo, Egypt.',
            href: 'https://maps.app.goo.gl/dh2SXkzQZsoUYwga7',
          },
          {
            title: 'United Arab Emirates Regional Office',
            address:
              'Office 103-73, RISEHUB - 103, Dubai Investment Park Second (DIP 2), Dubai, United Arab Emirates.',
            href: 'https://maps.app.goo.gl/LRhAp1G1Agfm4uhx5',
          },
        ],
      },
    ],
  },
  {
    id: 'resources',
    nav: '15. Resources',
    title: '15. Official Resources and References',
    blocks: [
      {
        kind: 'paragraph',
        text: 'Additional information about DynaOps365 and its developer is available through the following official resources:',
      },
      {
        kind: 'list',
        items: [
          { label: 'DynaOps365 official website.', href: '/' },
          { label: 'Product features and capabilities.', href: '/features' },
          'Industry-specific solution pages.',
          { label: 'Microsoft Dynamics 365 F&O integration page.', href: '/integration' },
          { label: 'DynaOps365 blog and published resources.', href: '/blog' },
          { label: 'Dyna Systems official corporate website.', href: COMPANY_SITE },
          { label: 'Official LinkedIn company and product pages.', href: CONTACT.linkedin },
          { label: 'Product demonstration request page.', href: '/demo' },
        ],
      },
      {
        kind: 'paragraph',
        text: 'This page serves as the official reference for DynaOps365 product information, capabilities, positioning, compatibility, and developer information. Its content is maintained and updated to reflect product enhancements, newly released capabilities, and changes to official company information.',
      },
      {
        kind: 'note',
        text: 'Last updated: December 2026 · © 2026 DynaOps365 – Dyna Systems. All rights reserved.',
      },
    ],
  },
];
