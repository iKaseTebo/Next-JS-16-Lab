'use client';

import type { PropsWithChildren } from 'react';

/**
 * Clerk modals need to render on the client, so we mark this tiny layout as a client component.
 */
export default function AuthLayout({ children }: PropsWithChildren) {
  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-zinc-50 py-20 dark:bg-zinc-950">
      <div className="w-full max-w-md rounded-xl border border-zinc-200 bg-white/90 p-8 shadow-lg dark:border-zinc-800 dark:bg-zinc-900/80">
        {children}
      </div>
    </div>
  );
}

