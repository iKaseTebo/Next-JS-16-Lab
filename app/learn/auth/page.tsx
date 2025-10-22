import Link from 'next/link';
import { LessonProgress } from '@/components/lessons/lesson-progress';

export default function AuthLessonPage() {
  return (
    <section className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold">Authentication with Clerk + Proxy</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-300">
          Clerk&apos;s Next.js SDK embraces the new Proxy file while keeping the familiar components for UI.
          We protect server routes with <code>auth().protect()</code>, wrap the tree with <code>ClerkProvider</code>,
          and render <code>SignIn</code> / <code>SignUp</code> pages in a dedicated route group.
        </p>
      </header>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Files to inspect</h2>
        <ul className="list-disc space-y-2 pl-6 text-sm text-zinc-600 dark:text-zinc-300">
          <li>
            <code>proxy.ts</code> - replaces <code>middleware.ts</code> and enforces auth by calling <code>auth().protect()</code> for the
            <code>/learn/authenticated</code> path.
          </li>
          <li>
            <code>app/providers.tsx</code> - hosts <code>ClerkProvider</code> and the training context inside a Client Component wrapper.
          </li>
          <li>
            <code>app/(auth)/sign-in/[[...sign-in]]/page.tsx</code> and <code>app/(auth)/sign-up/[[...sign-up]]/page.tsx</code> - render Clerk&apos;s prebuilt forms.
          </li>
          <li>
            <code>app/learn/authenticated/page.tsx</code> - example of a protected Server Component.
          </li>
        </ul>
      </div>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Try the flow</h2>
        <ol className="list-decimal space-y-2 pl-6 text-sm text-zinc-600 dark:text-zinc-300">
          <li>
            Open the protected page at{' '}
            <Link href="/learn/authenticated" className="underline">
              /learn/authenticated
            </Link>
            .
          </li>
          <li>
            Because the Proxy intercepts the request you will be redirected to{' '}
            <Link href="/sign-in" className="underline">
              /sign-in
            </Link>{' '}
            if you do not have a session.
          </li>
          <li>After signing in, the Proxy allows the request to continue and the page renders.</li>
        </ol>
      </div>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Clerk helpers you will use often</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          <li className="rounded-md border border-zinc-200 bg-white/70 p-4 text-sm dark:border-zinc-700 dark:bg-zinc-900/70">
            <strong>Server-side</strong>
            <p className="text-zinc-600 dark:text-zinc-300">
              <code>auth()</code> gives quick session checks, <code>currentUser()</code> returns the full profile.
            </p>
          </li>
          <li className="rounded-md border border-zinc-200 bg-white/70 p-4 text-sm dark:border-zinc-700 dark:bg-zinc-900/70">
            <strong>Client-side</strong>
            <p className="text-zinc-600 dark:text-zinc-300">
              <code>SignedIn</code>, <code>SignedOut</code>, <code>UserButton</code>, and <code>UserProfile</code>.
            </p>
          </li>
        </ul>
      </div>

      <LessonProgress slug="auth" />
    </section>
  );
}
