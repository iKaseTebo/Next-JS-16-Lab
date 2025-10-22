/**
 * Pretend data access layer so we can mimic server rendering patterns without relying on external APIs.
 * In real projects you would call your database or a REST endpoint here.
 */
export async function getFrameworkStars() {
  // Simulate latency to demonstrate streaming and loading states.
  await new Promise((resolve) => setTimeout(resolve, 350));

  return [
    { name: 'Next.js', stars: 120000 },
    { name: 'SvelteKit', stars: 20000 },
    { name: 'Remix', stars: 15000 },
  ];
}

export async function getLessonFeedback() {
  await new Promise((resolve) => setTimeout(resolve, 200));

  return [
    {
      id: 1,
      message: 'Server Actions make form handling feel like Rails again.',
      author: 'Taylor (Full-stack)',
    },
    {
      id: 2,
      message: 'Proxy replaces our global middleware with predictable routing rules.',
      author: 'Leslie (Platform)',
    },
  ];
}

export type DynamicTopic = {
  slug: string;
  title: string;
  summary: string;
  files: string[];
};

export const dynamicTopics: DynamicTopic[] = [
  {
    slug: 'generate-static-params',
    title: 'generateStaticParams',
    summary:
      'Statically prebuild dynamic routes by returning the list of params you want bundled at build time.',
    files: ['app/learn/dynamic/[topic]/page.tsx'],
  },
  {
    slug: 'generate-metadata',
    title: 'generateMetadata',
    summary:
      'Provide per-page SEO metadata that can depend on route params or fetched data.',
    files: ['app/learn/dynamic/[topic]/page.tsx'],
  },
  {
    slug: 'route-handlers',
    title: 'Route Handlers',
    summary: 'Use app/api/ files for REST-style APIs that share runtime primitives.',
    files: ['app/api/topics/[topic]/route.ts'],
  },
];

