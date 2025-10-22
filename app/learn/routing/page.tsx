import { LessonProgress } from '@/components/lessons/lesson-progress';

export default function RoutingLesson() {
  return (
    <section className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold">Routing, Layouts, and Route Groups</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-300">
          Next.js 16 keeps the App Router model: folders map directly to URL segments, and every
          <code>layout.tsx</code> wraps its sibling <code>page.tsx</code>. Route groups let you organise the filesystem
          without changing the URL.
        </p>
      </header>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Global layout</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          The root layout lives in <code className="font-mono">app/layout.tsx</code>. It sets up the fonts, wraps the tree in
          the <code>ClerkProvider</code>, and renders a shared navigation bar from <code>components/navigation/main-nav.tsx</code>.
          Because layouts are Server Components, we created <code>app/providers.tsx</code> as a small Client wrapper to host Clerk
          and our context.
        </p>
        <ul className="list-disc space-y-2 pl-6 text-sm text-zinc-600 dark:text-zinc-300">
          <li>
            <code>app/layout.tsx</code> - global metadata and the shared shell.
          </li>
          <li>
            <code>app/providers.tsx</code> - client-side providers that cannot run on the server.
          </li>
          <li>
            <code>components/navigation/main-nav.tsx</code> - navigation that highlights the active path.
          </li>
        </ul>
      </div>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Scoped layouts with route groups</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          All lesson pages live under <code>app/learn</code>. That folder has its own <code>layout.tsx</code> which renders a sticky sidebar.
          If we ever needed separate dashboard and marketing shells we could create folders such as <code>app/(marketing)/page.tsx</code> and
          <code>app/(dashboard)/page.tsx</code>; route groups (the parentheses) keep the URL clean while giving us multiple layouts.
        </p>
        <pre className="rounded-lg bg-zinc-900/90 p-4 text-sm text-zinc-100">
{`app
|- layout.tsx          # Root shell (Clerk, nav, footer)
|- page.tsx            # Landing page
\- learn
   |- layout.tsx       # Sidebar just for the /learn section
   |- page.tsx         # Curriculum index
   \- routing
      \- page.tsx      # This lesson`}
        </pre>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Because layouts nest, the sidebar automatically wraps every lesson without extra code. Try creating
          <code>app/learn/(advanced)/streaming/page.tsx</code> to see how route groups can help you factor advanced content without affecting the URL.
        </p>
      </div>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Navigation helpers</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Instead of hard-coding nav items in multiple places we keep a single source of truth in <code>lib/lessons.ts</code>.
          Both the top nav and the sidebar import that list, so adding a new lesson means creating a folder and an entry in that array.
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Explore the implementation in <code>components/navigation/main-nav.tsx</code> to see how we combine <code>usePathname</code> with context
          to highlight progress.
        </p>
      </div>

      <LessonProgress slug="routing" />
    </section>
  );
}
