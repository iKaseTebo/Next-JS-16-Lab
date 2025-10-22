# Next 16 Lab

A training playground that demonstrates the full Next.js **16.0** feature set with real-world patterns, Clerk authentication via the new **Proxy**, and heavily commented examples. Every page in the UI points back to the source so learners can connect the dots between documentation and implementation.

## Getting started

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) and open the "Curriculum" section to explore each lesson.

### Environment

Create a `.env` file (already seeded in this repo) with your Clerk keys:

```ini
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=...
CLERK_SECRET_KEY=...
```

The Proxy automatically protects `/learn/authenticated`, while `/sign-in` and `/sign-up` host Clerk's prebuilt flows.

## What's inside

| Topic | Where to look |
| --- | --- |
| App Router layouts, route groups, metadata | `app/layout.tsx`, `app/learn/layout.tsx`, `app/opengraph-image.tsx` |
| Server Components, streaming SSR, caching | `app/learn/ssr/page.tsx`, `lib/data.ts` |
| Client Components, hooks, CSR fetch | `app/learn/csr/page.tsx`, `components/lessons/feedback-panel.tsx` |
| Server Actions, Zod validation, revalidation | `app/learn/forms/page.tsx`, `app/learn/forms/actions.ts` |
| Route Handlers, Edge runtime, Proxy rename | `app/api/feedback/route.ts`, `app/api/topics/[topic]/route.ts`, `proxy.ts` |
| Clerk integration with Proxy | `app/providers.tsx`, `app/(auth)/*`, `app/learn/auth/page.tsx` |
| Context & shared state | `contexts/learning-progress.tsx`, `components/lessons/lesson-progress.tsx` |
| Dynamic routing & metadata | `app/learn/dynamic/[topic]/page.tsx`, `lib/data.ts` |
| TypeScript component patterns | `app/learn/components/page.tsx`, `lib/lessons.ts` |

Every lesson ends with a progress button powered by React context so learners can see state updates propagate through both the main nav and sidebar.

## Clerk + Proxy quick reference

* `proxy.ts` replaces the legacy `middleware.ts`. We call `auth().protect()` to enforce session checks before pages render.
* `app/providers.tsx` is a lightweight Client wrapper that hosts `ClerkProvider` plus the demo context, keeping the root layout server-rendered.
* `app/(auth)/sign-in` and `app/(auth)/sign-up` render Clerk components. Update the env file to change default routes.
* Protected routes such as `app/learn/authenticated/page.tsx` use `auth()` and `currentUser()` from `@clerk/nextjs/server`.

## Supabase + Drizzle note

We simulate persistence with in-memory arrays for clarity. When you are ready to wire up a real database (Supabase + Drizzle):

1. Create your schema and migrations in `drizzle/`.
2. Export data helpers from `lib/db.ts` (mirroring what we do in `lib/data.ts`).
3. Swap the mock helpers inside server actions and route handlers with real queries.

## Deployment

The project targets Vercel out of the box:

- Proxy and Edge route handlers work on Vercel's edge network.
- Metadata and Open Graph image generation happen at build time.
- Environment variables can be configured through Vercel's dashboard.

`npm run build` performs a production build; `npm run start` launches the optimized server locally for smoke testing before deploying.
