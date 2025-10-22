'use client';

import { ClerkProvider } from '@clerk/nextjs';
import type { PropsWithChildren } from 'react';
import { LearningProgressProvider } from '@/contexts/learning-progress';

/**
 * Wraps the app in client-side providers that must live outside of Server Components.
 * We keep this minimal so RootLayout can stay a Server Component while still getting Clerk + context.
 */
export function AppProviders({ children }: PropsWithChildren) {
  return (
    <ClerkProvider>
      {/* Expose a simple context so we can demonstrate how shared state flows through the tree. */}
      <LearningProgressProvider>{children}</LearningProgressProvider>
    </ClerkProvider>
  );
}

