import Link from 'next/link';
import { lessons } from '@/lib/lessons';

export default function LearnIndexPage() {
  return (
    <section className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">Choose a lesson</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-300">
          Each page explains the feature, links to the relevant source file, and provides a runnable
          demo. Mark items complete as you go using the tracker at the end of every lesson.
        </p>
      </header>
      <div className="grid gap-6 sm:grid-cols-2">
        {lessons.map((lesson) => (
          <Link key={lesson.slug} href={lesson.href} className="lesson-card flex flex-col gap-2">
            <h2 className="text-xl font-semibold">{lesson.title}</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-300">{lesson.description}</p>
            <p className="text-xs uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
              {lesson.tags.join(' - ')}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
