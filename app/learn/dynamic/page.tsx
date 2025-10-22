import Link from 'next/link';
import { LessonProgress } from '@/components/lessons/lesson-progress';
import { dynamicTopics } from '@/lib/data';

export default function DynamicRoutingLessonPage() {
  return (
    <section className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold">Dynamic routes &amp; generateStaticParams</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-300">
          Dynamic segments use square brackets. You can choose to statically pre-render a subset of paths via
          <code>generateStaticParams</code> or opt into runtime rendering by returning an empty array.
        </p>
      </header>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Files involved</h2>
        <ul className="list-disc space-y-2 pl-6 text-sm text-zinc-600 dark:text-zinc-300">
          <li>
            <code>app/learn/dynamic/page.tsx</code> - this overview page.
          </li>
          <li>
            <code>app/learn/dynamic/[topic]/page.tsx</code> - renders details for one topic.
          </li>
          <li>
            <code>app/api/topics/[topic]/route.ts</code> - API counterpart used by the CSR demo and referenced in this lesson.
          </li>
        </ul>
      </div>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Available topics</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Click any card to navigate to the dynamic segment. Check the source at <code>lib/data.ts</code> to see how the topics list is shared across features.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {dynamicTopics.map((topic) => (
            <Link
              key={topic.slug}
              href={`/learn/dynamic/${topic.slug}`}
              className="rounded-lg border border-zinc-200 bg-white/80 p-4 transition hover:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-900/70"
            >
              <h3 className="text-lg font-semibold">{topic.title}</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">{topic.summary}</p>
            </Link>
          ))}
        </div>
      </div>

      <LessonProgress slug="dynamic" />
    </section>
  );
}
