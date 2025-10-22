import { Suspense } from 'react';
import { LessonProgress } from '@/components/lessons/lesson-progress';
import { getFrameworkStars } from '@/lib/data';

// Revalidate this page every two minutes so cached data stays fresh when deployed.
export const revalidate = 120;

async function StarsTable() {
  // Because this function runs on the server we can await data directly.
  const frameworks = await getFrameworkStars();

  return (
    <table className="min-w-full divide-y divide-zinc-200 text-sm dark:divide-zinc-800">
      <thead>
        <tr className="text-left">
          <th className="px-3 py-2 font-semibold">Framework</th>
          <th className="px-3 py-2 font-semibold">GitHub Stars</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
        {frameworks.map((framework) => (
          <tr key={framework.name}>
            <td className="px-3 py-2 font-medium">{framework.name}</td>
            <td className="px-3 py-2 tabular-nums">{framework.stars.toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default async function SSRLesson() {
  return (
    <section className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold">Server-side rendering with streaming</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-300">
          In Next.js 16 every component is server-first. You only opt into the client runtime with a{' '}
          <code className="font-mono">&quot;use client&quot;</code> directive. Here we fetch data directly in a
          Server Component, cache the result for two minutes, and stream the UI down using{' '}
          <code>Suspense</code>.
        </p>
      </header>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Key files</h2>
        <ul className="list-disc space-y-2 pl-6 text-sm text-zinc-600 dark:text-zinc-300">
          <li>
            <code>app/learn/ssr/page.tsx</code> - this Server Component renders the lesson.
          </li>
          <li>
            <code>lib/data.ts</code> - fake data access layer that simulates latency.
          </li>
          <li>
            <code>app/learn/ssr/page.tsx</code> exports <code>revalidate = 120</code> to opt into ISR.
          </li>
        </ul>
      </div>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Streaming UI with Suspense</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Wrapping the server component in <code>Suspense</code> lets the shell render immediately.
          The table appears once the promise resolves, which is great for analytics dashboards.
        </p>
        <Suspense
          fallback={
            <div className="rounded-lg border border-dashed border-zinc-300 p-6 text-sm text-zinc-500 dark:border-zinc-700">
              Loading data from the server...
            </div>
          }
        >
          {/* StarsTable waits on getFrameworkStars which lives in lib/data.ts */}
          <StarsTable />
        </Suspense>
      </div>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Cache control recap</h2>
        <ul className="list-disc space-y-2 pl-6 text-sm text-zinc-600 dark:text-zinc-300">
          <li>
            <code>fetch()</code> is cached by default on the server. Use <code>{`{ cache: 'no-store' }`}</code>{' '}
            to bypass caching.
          </li>
          <li>
            Setting <code>export const revalidate</code> on a page or layout opts into ISR. Next.js regenerates
            the route in the background after the window expires.
          </li>
          <li>
            Need full control? Move the logic to a Route Handler in <code>app/api/*</code> and call it from the
            client with <code>fetch</code>.
          </li>
        </ul>
      </div>

      <LessonProgress slug="ssr" />
    </section>
  );
}

