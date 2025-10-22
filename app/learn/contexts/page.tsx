import { LessonProgress } from '@/components/lessons/lesson-progress';

export default function ContextLessonPage() {
  return (
    <section className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold">React Context in the App Router</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-300">
          Context works the same way inside Next.js Server Components, but we keep providers on the client.
          This project tracks lesson progress with <code>contexts/learning-progress.tsx</code> and exposes
          a <code>useLearningProgress</code> hook.
        </p>
      </header>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">How the provider is wired up</h2>
        <ol className="list-decimal space-y-2 pl-6 text-sm text-zinc-600 dark:text-zinc-300">
          <li>
            <code>contexts/learning-progress.tsx</code> exports the provider and hook. It uses <code>useState</code>
            and <code>useCallback</code> to manage the progress map.
          </li>
          <li>
            <code>app/providers.tsx</code> wraps the app with <code>LearningProgressProvider</code> inside the
            <code>ClerkProvider</code>.
          </li>
          <li>
            Components such as <code>MainNav</code>, <code>LessonSidebar</code>, and <code>LessonProgress</code>
            consume the context to show status and allow completion.
          </li>
        </ol>
      </div>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Why we need client components</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Context providers rely on React state, which only runs in the browser. That is why <code>LearningProgressProvider</code>
          and the UI that reads it have a <code>&quot;use client&quot;</code> directive. Server Components can still render them;
          the tree just switches to client mode for that subtree.
        </p>
      </div>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Try marking progress</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Click the button below to mark this lesson complete. Because the context lives at the top of the tree,
          the badge updates in both the main nav and sidebar.
        </p>
        <LessonProgress slug="contexts" cta="Mark contexts lesson complete" />
      </div>
    </section>
  );
}
