export type Lesson = {
  title: string;
  description: string;
  href: string;
  slug: string;
  tags: string[];
};

/**
 * Central list of lessons so we can reuse it across the nav, overview page, and references.
 */
export const lessons: Lesson[] = [
  {
    title: 'Routing & Layouts',
    description: 'Route groups, nested layouts, and how file conventions map to URLs.',
    href: '/learn/routing',
    slug: 'routing',
    tags: ['app router', 'layouts', 'route groups'],
  },
  {
    title: 'Server-Side Rendering (SSR)',
    description: 'Server Components, streaming data, and cache control with fetch.',
    href: '/learn/ssr',
    slug: 'ssr',
    tags: ['server components', 'fetch', 'caching'],
  },
  {
    title: 'Client-Side Rendering (CSR)',
    description: 'Client Components, hooks, and when to opt into the client runtime.',
    href: '/learn/csr',
    slug: 'csr',
    tags: ['client components', 'hooks', 'effects'],
  },
  {
    title: 'Components & Type Safety',
    description: 'Server vs Client Components, shared props, and leaning on TypeScript for safety.',
    href: '/learn/components',
    slug: 'components',
    tags: ['components', 'typescript'],
  },
  {
    title: 'Forms & Server Actions',
    description: 'Progressive enhancement with `use server`, validation, and revalidation.',
    href: '/learn/forms',
    slug: 'forms',
    tags: ['server actions', 'zod', 'revalidatePath'],
  },
  {
    title: 'API Routes & Proxy',
    description: 'Route handlers, new Proxy behavior, and how Clerk plugs in.',
    href: '/learn/api',
    slug: 'api',
    tags: ['route handlers', 'proxy', 'clerk'],
  },
  {
    title: 'Authentication with Clerk',
    description: 'Protecting routes, using the new Proxy, and rendering auth-aware UI.',
    href: '/learn/auth',
    slug: 'auth',
    tags: ['clerk', 'proxy', 'auth'],
  },
  {
    title: 'Contexts & Shared State',
    description: 'React context in the App Router and practical patterns.',
    href: '/learn/contexts',
    slug: 'contexts',
    tags: ['context', 'providers'],
  },
  {
    title: 'SEO & Metadata',
    description: 'Metadata API, Open Graph images, and structured data tips.',
    href: '/learn/seo',
    slug: 'seo',
    tags: ['metadata', 'seo'],
  },
  {
    title: 'Dynamic Routes & Params',
    description: 'generateStaticParams, dynamic segments, and route handlers.',
    href: '/learn/dynamic',
    slug: 'dynamic',
    tags: ['dynamic routes', 'params'],
  },
];

