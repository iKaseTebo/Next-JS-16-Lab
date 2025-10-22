import { LessonProgress } from '@/components/lessons/lesson-progress';

export default function ComponentsLessonPage() {
  return (
    <section className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold">Server vs Client Components + TypeScript</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-300">
          Next.js defaults to Server Components. You opt into Client Components with <code>&quot;use client&quot;</code>.
          This lesson shows how we share types, keep props typed, and organise reusable pieces under <code>components/</code>.
        </p>
      </header>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Server Components in action</h2>
        <ul className="list-disc space-y-2 pl-6 text-sm text-zinc-600 dark:text-zinc-300">
          <li>
            Pages such as <code>app/page.tsx</code> or <code>app/learn/ssr/page.tsx</code> run on the server. They can read
            the filesystem, query databases, and never ship secrets to the browser.
          </li>
          <li>
            We keep heavy data fetching in <code>lib/data.ts</code>, returning typed objects that the page can render immediately.
          </li>
          <li>
            Server Components can still render Client Components - the tree simply hydrates that subtree in the browser.
          </li>
        </ul>
      </div>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Client Components</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Any file that starts with <code>&quot;use client&quot;</code> gets bundled for the browser. We use Client Components for
          navigation (<code>MainNav</code>), context consumers (<code>LessonProgress</code>), and Clerk UI (sign-in forms).
          They rely on React hooks like <code>useEffect</code> or <code>useState</code>.
        </p>
        <pre className="rounded-lg bg-zinc-900/90 p-4 text-xs text-zinc-100">
{`'use client';

import { usePathname } from 'next/navigation';

export function MainNav() {
  const pathname = usePathname();
  // ...
}`}
        </pre>
      </div>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">TypeScript tips</h2>
        <ul className="list-disc space-y-2 pl-6 text-sm text-zinc-600 dark:text-zinc-300">
          <li>
            Define reusable types next to your data. See <code>lib/lessons.ts</code> and <code>lib/data.ts</code> to
            understand how arrays gain typed accessors.
          </li>
          <li>
            Server Components accept typed <code>params</code>. In <code>app/learn/dynamic/[topic]/page.tsx</code> we annotate
            the params promise to keep TypeScript strict.
          </li>
          <li>
            Route handlers return <code>NextResponse</code>. Typing the JSON payload helps editors autocomplete fields in
            client fetchers.
          </li>
        </ul>
      </div>

      <LessonProgress slug="components" />
    </section>
  );
}
