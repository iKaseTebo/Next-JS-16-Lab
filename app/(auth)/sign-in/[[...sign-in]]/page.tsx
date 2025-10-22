'use client';

import { SignIn } from '@clerk/nextjs';

export default function SignInPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">Sign in</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-300">
        This route is powered by Clerk&apos;s embedded component. Because we configured <code>proxy.ts</code>,
        users who visit protected URLs without a session will be redirected here before the page renders.
      </p>
      <SignIn routing="path" />
    </div>
  );
}

