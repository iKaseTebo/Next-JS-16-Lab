import { auth, currentUser } from '@clerk/nextjs/server';

export const dynamic = 'force-dynamic';

export default async function AuthenticatedSamplePage() {
  const { userId } = auth();

  if (!userId) {
    // Proxy catches most cases, but this keeps TypeScript happy if someone bypasses it.
    return (
      <div className="rounded-lg border border-amber-500/40 bg-amber-500/10 p-6 text-sm text-amber-700 dark:text-amber-200">
        You need to sign in before viewing this page.
      </div>
    );
  }

  const user = await currentUser();

  return (
    <div className="space-y-4 rounded-lg border border-zinc-200 bg-white/80 p-6 text-sm dark:border-zinc-700 dark:bg-zinc-900/70">
      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Welcome back!</h2>
      <p className="text-zinc-600 dark:text-zinc-300">
        You are authenticated as <strong>{user?.fullName ?? user?.username ?? user?.emailAddresses[0]?.emailAddress}</strong>.
      </p>
      <p className="text-zinc-600 dark:text-zinc-300">
        Because this page is a Server Component, we can safely read Clerk data without exposing secrets
        to the browser.
      </p>
    </div>
  );
}

