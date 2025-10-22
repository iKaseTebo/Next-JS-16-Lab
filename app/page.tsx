import Link from "next/link";
import { lessons } from "@/lib/lessons";

export default function HomePage() {
  // Highlight the first few lessons on the landing page so learners know where to start.
  const spotlight = lessons.slice(0, 3);

  return (
    <div className="space-y-12">
      {/* Hero section explains what this training project covers. */}
      <section className="space-y-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Welcome to the lab
        </p>
        <h1 className="text-4xl font-semibold tracking-tight">
          Master Next.js 16 through annotated, production-grade examples.
        </h1>
        <p className="max-w-2xl text-lg text-zinc-600 dark:text-zinc-300">
          This project looks and feels like the apps you build at work: Clerk
          authentication powered by the new Proxy, server actions with
          optimistic UI, API routes, dynamic layouts, and more. Every lesson
          links to the source so you can see the pattern in context.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/learn"
            className="rounded-full bg-zinc-900 px-5 py-2 text-sm font-semibold text-zinc-50 transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Start learning
          </Link>
          <Link
            href="/learn/api"
            className="rounded-full border border-zinc-300 px-5 py-2 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            See the Proxy in action
          </Link>
        </div>
      </section>

      {/* Quick cards that act as teasers for the deeper /learn pages. */}
      <section className="grid gap-6 lg:grid-cols-3">
        {spotlight.map((lesson) => (
          <article
            key={lesson.slug}
            className="lesson-card flex flex-col gap-3"
          >
            <p className="text-xs uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
              {lesson.tags.join(" - ")}
            </p>
            <h2 className="text-2xl font-semibold">{lesson.title}</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-300">
              {lesson.description}
            </p>
            <Link
              href={lesson.href}
              className="text-sm font-semibold text-zinc-900 underline decoration-dotted underline-offset-4 dark:text-zinc-100"
            >
              Jump to lesson -&gt;
            </Link>
          </article>
        ))}
      </section>

      {/* Recap everything learners will see inside the curriculum. */}
      <section className="lesson-card space-y-4 bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-50">
        <h2 className="text-xl font-semibold">What you will implement</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm">
          <li>
            Server, client, and shared components with caching rules clearly
            annotated.
          </li>
          <li>
            Route handlers, streaming SSR, and API routes using the latest
            Next.js conventions.
          </li>
          <li>
            Clerk authentication configured with the Proxy replacement for
            middleware.
          </li>
          <li>
            Server Actions powering form submissions with Zod validation and
            revalidation hooks.
          </li>
          <li>
            SEO-ready metadata, Open Graph image generation, and deployment tips
            for Vercel.
          </li>
        </ul>
      </section>
    </div>
  );
}
