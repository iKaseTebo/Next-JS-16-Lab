import Link from 'next/link';
import { LessonProgress } from '@/components/lessons/lesson-progress';

export default function ApiLessonPage() {
  return (
    <section className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold">API routes, Route Handlers, and the Proxy</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-300">
          Next.js unifies traditional API routes and App Router handlers. Anything inside <code>app/api</code> is
          deployed as an Edge-ready handler that shares the same request primitives as your Server Components. Next.js 16
          also renames <code>middleware.ts</code> to <code>proxy.ts</code> so your interception logic still runs before
          the request reaches a route.
        </p>
      </header>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Route Handlers in this project</h2>
        <ul className="list-disc space-y-2 pl-6 text-sm text-zinc-600 dark:text-zinc-300">
          <li>
            <code>app/api/feedback/route.ts</code> - Edge runtime handler that feeds the CSR lesson.
          </li>
          <li>
            <code>app/api/topics/[topic]/route.ts</code> - dynamic handler returning JSON for the dynamic routes lesson.
          </li>
          <li>
            You can add methods like <code>POST</code> or <code>PATCH</code> by exporting matching functions from the same
            file.
          </li>
        </ul>
        <pre className="rounded-lg bg-zinc-900/90 p-4 text-xs text-zinc-100">
{`export async function GET(request, { params }) {
  const topic = await params
  // Fetch from your DB or Supabase here
  return NextResponse.json(topic)
}`}
        </pre>
      </div>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">From middleware.ts to proxy.ts</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Next.js 16 renames middleware to Proxy to better reflect its capabilities. The filename changes to
          <code>proxy.ts</code>, but the type signature stays the same. Export a default function that receives
          <code>NextRequest</code> and returns a <code>NextResponse</code>.
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          This project uses <code>proxy.ts</code> to integrate Clerk. We call <code>auth().protect()</code> when the
          request targets <code>/learn/authenticated</code>. Older tutorials that reference <code>middleware.ts</code>
          still apply - just rename the file.
        </p>
        <pre className="rounded-lg bg-zinc-900/90 p-4 text-xs text-zinc-100">
{`// proxy.ts
export default clerkMiddleware((auth, req) => {
  if (req.nextUrl.pathname.startsWith('/learn/authenticated')) {
    auth().protect();
  }
  return NextResponse.next();
});`}
        </pre>
      </div>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Why Clerk works better with Proxy</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Clerk automatically issues 307 redirects or rewrites when a visitor is not authenticated. The Proxy runs before
          the request hits your page or API handler, so protected routes never render without a session. Compared to
          legacy middleware, the developer experience is the same - you just gain clarity that this file proxies requests.
        </p>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          We still wrap the component tree with <code>ClerkProvider</code> (see <code>app/providers.tsx</code>). On the
          server you can call <code>auth()</code> or <code>currentUser()</code> from <code>@clerk/nextjs/server</code>.
          On the client we use <code>SignedIn</code>, <code>SignedOut</code>, and <code>UserButton</code> like the nav does.
        </p>
        <Link
          href="/learn/auth"
          className="text-sm font-semibold text-zinc-900 underline decoration-dotted underline-offset-4 dark:text-zinc-100"
        >
          Head to the Clerk lesson for a full walk-through &gt;
        </Link>
      </div>

      <LessonProgress slug="api" />
    </section>
  );
}
