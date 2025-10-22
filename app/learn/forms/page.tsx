import { LessonProgress } from '@/components/lessons/lesson-progress';
import { LessonFeedbackForm } from '@/components/lessons/feedback-form';
import { getLessonSubmissions } from './actions';

export default async function FormsLessonPage() {
  const submissions = await getLessonSubmissions();

  return (
    <section className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold">Forms and Server Actions</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-300">
          Server Actions bridge client interactions and server mutations without building an API layer.
          They run securely on the server, can touch your database directly, and integrate with React form helpers
          such as <code>useFormState</code> and <code>useFormStatus</code>.
        </p>
      </header>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Server Action highlights</h2>
        <ul className="list-disc space-y-2 pl-6 text-sm text-zinc-600 dark:text-zinc-300">
          <li>
            <code>app/learn/forms/actions.ts</code> exports <code>recordLessonFeedback</code> with a <code>&quot;use server&quot;</code> directive.
            It validates input with Zod, stores it in memory, and calls <code>revalidatePath</code>.
          </li>
          <li>
            <code>components/lessons/feedback-form.tsx</code> consumes the action through <code>useFormState</code> so validation errors show up inline.
          </li>
          <li>
            Because the action invalidates the cache, the Server Component below re-renders with the freshly stored submissions.
          </li>
        </ul>
      </div>

      <div className="lesson-card space-y-6">
        <h2 className="text-xl font-semibold">Try it yourself</h2>
        <LessonFeedbackForm />
        <div className="space-y-3">
          <h3 className="text-lg font-semibold">Submissions</h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-300">
            These are kept in-memory for training purposes. On a real project you would insert into your database
            (for example Supabase through Drizzle) and maybe kick off background jobs.
          </p>
          <ul className="space-y-3">
            {submissions.length ? (
              submissions.map((submission, index) => (
                <li
                  key={`${submission.createdAt}-${index}`}
                  className="rounded-lg border border-zinc-200 bg-white/80 p-4 text-sm dark:border-zinc-700 dark:bg-zinc-900/70"
                >
                  <p className="font-semibold text-zinc-900 dark:text-zinc-100">{submission.name}</p>
                  <p className="text-zinc-600 dark:text-zinc-300">{submission.message}</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Stored at {new Date(submission.createdAt).toLocaleTimeString()}
                  </p>
                </li>
              ))
            ) : (
              <li className="rounded-lg border border-dashed border-zinc-300 p-4 text-sm text-zinc-500 dark:border-zinc-700">
                No submissions yet - try the form above to see the server action run.
              </li>
            )}
          </ul>
        </div>
      </div>

      <LessonProgress slug="forms" />
    </section>
  );
}
