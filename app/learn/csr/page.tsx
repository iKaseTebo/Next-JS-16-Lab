import { LessonProgress } from '@/components/lessons/lesson-progress';
import { FeedbackPanel } from '@/components/lessons/feedback-panel';

export default function CSRLesson() {
  return (
    <section className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold">Client-side rendering (CSR)</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-300">
          When you need interactivity, browser-only APIs, or frequently mutating data you can opt a
          component into the client runtime with <code>&quot;use client&quot;</code>. The parent page
          can stay on the server and render the client component where needed.
        </p>
      </header>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">When to choose CSR</h2>
        <ul className="list-disc space-y-2 pl-6 text-sm text-zinc-600 dark:text-zinc-300">
          <li>Interactive charts or drag-and-drop experiences.</li>
          <li>Views powered by live user input (search boxes, filters, editors).</li>
          <li>Data that updates rapidly and would thrash the server cache.</li>
        </ul>
      </div>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">
          Demo: fetching lesson feedback via a client component
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          The component below lives in <code>components/lessons/feedback-panel.tsx</code> and starts
          with <code>&quot;use client&quot;</code>. It uses <code>useTransition</code> to manage the
          loading indicator and grabs data from the Route Handler at <code>app/api/feedback/route.ts</code>.
        </p>
        <FeedbackPanel />
      </div>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Patterns to remember</h2>
        <ul className="list-disc space-y-2 pl-6 text-sm text-zinc-600 dark:text-zinc-300">
          <li>
            Keep the surface area small: the page stays a Server Component and renders a single
            client widget.
          </li>
          <li>
            The client widget can still call server actions or route handlers; just make sure to
            disable caching with <code>{`fetch(url, { cache: 'no-store' })`}</code> or explicit{' '}
            <code>revalidate</code> settings.
          </li>
          <li>
            Use libraries like React Query or SWR for more advanced caching; the same rules apply.
          </li>
        </ul>
      </div>

      <LessonProgress slug="csr" />
    </section>
  );
}

