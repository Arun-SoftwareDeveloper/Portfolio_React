export const NEXUS_VISION = {
  title: 'From an E-commerce Idea to an Engineered Digital Platform',
  subtitle:
    'Exploring how I approach product architecture, frontend engineering, backend integration, data management, automation, and cloud infrastructure through Nexus.',
  pillars: [
    {
      title: 'Why I Started Building Nexus',
      description:
        'To move beyond isolated CRUD exercises and practise building a complete digital commerce platform spanning storefront UX, admin workflows, API boundaries, and deployment readiness.',
    },
    {
      title: 'Problems Being Solved',
      description:
        'Synchronising product discovery, cart state, role-based admin operations, and clean data contracts without tightly coupling UI components to backend schemas.',
    },
    {
      title: 'Why Modular Architecture Matters',
      description:
        'Separating shared types, validators, auth helpers, and database access into dedicated packages prevents duplication and keeps both storefront and admin surfaces maintainable.',
    },
    {
      title: 'Responsible AI-Assisted Engineering',
      description:
        'Using Cursor and Claude Code to accelerate boilerplate and refactoring while manually verifying component boundaries, TypeScript contracts, and edge-case states.',
    },
  ],
};

export const MATURITY_ITEMS = [
  {
    name: 'Next.js App Router Storefront',
    status: 'implemented',
    statusLabel: 'Implemented',
    summary: 'Category routing, product listing, search filtering, product detail pages, cart state provider, and loading skeletons.',
  },
  {
    name: 'Tailwind CSS & Responsive UI',
    status: 'implemented',
    statusLabel: 'Implemented',
    summary: 'Mobile-first catalog grids, breadcrumbs, header/footer navigation, and reusable component styling.',
  },
  {
    name: 'Monorepo & Shared Packages Design',
    status: 'in-progress',
    statusLabel: 'Configured / In-Progress',
    summary: 'Turborepo-style workspace layout (apps/storefront + shared packages: types, validators, config, auth-utils, db, services, queue, email).',
  },
  {
    name: 'Node.js 20 Alpine Containerisation',
    status: 'in-progress',
    statusLabel: 'Configured / In-Progress',
    summary: 'Monorepo-aware Dockerfile pattern for apps/storefront targeting lightweight production builds.',
  },
  {
    name: 'Express.js API, MongoDB Atlas & RBAC',
    status: 'in-progress',
    statusLabel: 'In-Progress',
    summary: 'REST endpoints, JWT authentication, role-based admin access, and MongoDB Atlas persistence.',
  },
  {
    name: 'Redis, GitHub Actions, Kubernetes & AWS',
    status: 'planned',
    statusLabel: 'Planned / Learning',
    summary: 'Caching/queue workers with Redis, CI/CD automation via GitHub Actions, K8s manifests, and AWS EC2/S3 deployment.',
  },
];

export const WORKFLOW_STAGES = [
  {
    id: 'stage-1',
    number: '01',
    title: 'Product Discovery & Planning',
    tagline: 'Translating commerce goals into clear functional & technical scope.',
    flowChain: [
      'Business Requirements',
      'Product Planning',
      'Technical Requirements',
      'Development Roadmap',
    ],
    points: [
      {
        label: 'User Personas & Journeys',
        detail: 'Mapped Shopper journeys (browse → filter → inspect → cart → checkout) and Store Admin journeys (catalog CRUD → inventory → order status).',
      },
      {
        label: 'Functional & Non-Functional Scope',
        detail: 'Defined catalog search, role-gated admin routes, responsive layout targets, predictable error states, and clean URL routing.',
      },
      {
        label: 'Feature Prioritisation',
        detail: 'Sequenced core storefront discovery and cart state first, followed by admin RBAC, shared validation contracts, and containerisation.',
      },
    ],
  },
  {
    id: 'stage-2',
    number: '02',
    title: 'UI/UX & Frontend Planning',
    tagline: 'Designing information architecture and resilient UI states before coding.',
    flowChain: [
      'Information Architecture',
      'Component Hierarchy',
      'State & Edge Cases',
      'Responsive UI',
    ],
    points: [
      {
        label: 'Discovery & Shopping Experience',
        detail: 'Structured clear category navigation, breadcrumb trails, search filtering, and focused product detail views.',
      },
      {
        label: 'Admin Dashboard Experience',
        detail: 'Planned structured table/form workflows for inventory updates, order tracking, and role-protected actions.',
      },
      {
        label: 'Explicit UI State Coverage',
        detail: 'Accounted for Loading (skeletons via loading.jsx), Error boundaries, Empty search/cart states, and Not-Found routes.',
      },
    ],
  },
  {
    id: 'stage-3',
    number: '03',
    title: 'System Architecture',
    tagline: 'Monorepo boundaries, shared packages, type safety, and API contracts.',
    flowChain: [
      'apps/storefront',
      'packages/types & validators',
      'packages/auth-utils & services',
      'packages/db & queue',
    ],
    points: [
      {
        label: 'Separation of Concerns',
        detail: 'Kept UI rendering in apps/storefront while isolating validation schemas, auth utilities, DB models, and email/queue adapters.',
      },
      {
        label: 'Type Safety & API Contracts',
        detail: 'Shared TypeScript interfaces and validators prevent payload drift between Next.js client forms and backend REST handlers.',
      },
      {
        label: 'Authentication & Authorisation',
        detail: 'Separated JWT verification and RBAC role checks into reusable auth utilities for protected admin endpoints.',
      },
    ],
  },
  {
    id: 'stage-4',
    number: '04',
    title: 'Frontend Engineering',
    tagline: 'Next.js App Router, Server vs. Client boundaries, and performance.',
    flowChain: [
      'Server Route (page.jsx)',
      'Streaming Skeleton (loading.jsx)',
      'Client Interactive Islands',
      'CartProvider Context',
    ],
    points: [
      {
        label: 'Server & Client Component Split',
        detail: 'Kept route entry points and metadata lean while isolating interactive search, product lists, and cart state in Client Components.',
      },
      {
        label: 'State, Validation & Error Handling',
        detail: 'Managed cart state via React Context (CartProvider), paired with form validation, skeleton loading states, and error boundaries.',
      },
      {
        label: 'SEO, Metadata & Responsiveness',
        detail: 'Configured App Router layout metadata, semantic HTML landmarks, and responsive Tailwind CSS grids.',
      },
    ],
  },
];

export const MONOREPO_NODES = [
  {
    id: 'root',
    path: 'package.json & turbo.json',
    kind: 'Workspace Root',
    status: 'Configured',
    description: 'Coordinates monorepo scripts, task pipelines, linting, and shared build caching across apps and packages.',
  },
  {
    id: 'storefront',
    path: 'apps/storefront',
    kind: 'Next.js App Router',
    status: 'Implemented Foundation',
    description: 'Customer-facing storefront (app/shop/[category], ProductList, Search, detailProduct/[id], cart, CartProvider, Header, Footer).',
  },
  {
    id: 'dockerfile',
    path: 'apps/storefront/Dockerfile',
    kind: 'Node.js 20 Alpine',
    status: 'Configured',
    description: 'Monorepo-aware multi-stage Docker build copying root workspace manifests and shared package dependencies.',
  },
  {
    id: 'types',
    path: 'packages/types',
    kind: 'Shared Package',
    status: 'In-Progress',
    description: 'Centralised TypeScript interfaces for Products, Categories, Orders, Users, and API response envelopes.',
  },
  {
    id: 'validators',
    path: 'packages/validators',
    kind: 'Shared Package',
    status: 'In-Progress',
    description: 'Shared input validation schemas used by both storefront/admin forms and backend request handlers.',
  },
  {
    id: 'config',
    path: 'packages/config',
    kind: 'Shared Package',
    status: 'In-Progress',
    description: 'Environment variable parsing, shared ESLint/TSConfig presets, and application constants.',
  },
  {
    id: 'auth-utils',
    path: 'packages/auth-utils',
    kind: 'Shared Package',
    status: 'In-Progress',
    description: 'JWT token helpers, password hashing wrappers, and Role-Based Access Control (RBAC) permission guards.',
  },
  {
    id: 'db',
    path: 'packages/db',
    kind: 'Shared Package',
    status: 'In-Progress',
    description: 'MongoDB / MongoDB Atlas connection management and data model definitions.',
  },
  {
    id: 'services',
    path: 'packages/services',
    kind: 'Shared Package',
    status: 'In-Progress',
    description: 'Reusable domain services (catalog queries, order processing, inventory checks) decoupled from HTTP controllers.',
  },
  {
    id: 'queue',
    path: 'packages/queue',
    kind: 'Shared Package',
    status: 'Planned',
    description: 'Background job abstraction (targeting Redis) for async order confirmation and inventory sync.',
  },
  {
    id: 'email',
    path: 'packages/email',
    kind: 'Shared Package',
    status: 'Planned',
    description: 'Transactional email templates and delivery adapter for order receipts and account notifications.',
  },
];

export const FRONTEND_COMPONENT_FLOW = [
  {
    name: 'app/layout.tsx',
    role: 'Root Server Layout',
    detail: 'Loads global fonts, Tailwind CSS, metadata, and wraps children with CartProvider.',
  },
  {
    name: 'app/shop/[category]/page.jsx',
    role: 'Route Entry + Loading',
    detail: 'Dynamic category route paired with loading.jsx skeleton fallback during navigation.',
  },
  {
    name: 'Search.jsx & ProductList.jsx',
    role: 'Client Interactive UI',
    detail: 'Handles live keyword filtering, responsive product cards, and empty-state feedback.',
  },
  {
    name: 'shop/detailProduct/[id]/page.jsx',
    role: 'Product Detail View',
    detail: 'Displays product specs, pricing, breadcrumbs, and Add-to-Cart action.',
  },
  {
    name: 'provider/CartProvider.jsx & cart/page.jsx',
    role: 'Client State Management',
    detail: 'Maintains cart items, quantity updates, and order summary state across routes.',
  },
];
