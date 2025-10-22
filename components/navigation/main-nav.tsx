'use client';

import { SignedIn, SignedOut, UserButton } from '@clerk/nextjs';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { lessons } from '@/lib/lessons';
import { useLearningProgress } from '@/contexts/learning-progress';
import { useMemo } from 'react';

const baseLinks = [
  { href: '/', label: 'Overview' },
  { href: '/learn', label: 'Curriculum' },
];

/**
 * Small badge that renders a consistent indicator for lesson progress.
 */
function ProgressBadge({ slug }: { slug: string }) {
  const { progress } = useLearningProgress();
  const status = progress[slug];

  if (!status) return null;

  const label = status === 'completed' ? 'Done' : 'In progress';
  const color =
    status === 'completed'
      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-200'
      : 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-200';

  return (
    <span className={`ml-auto rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${color}`}>
      {label}
    </span>
  );
}

/**
 * Side navigation that stays visible on the left edge and shows auth status.
 */
export function MainNav() {
  const pathname = usePathname();
  const lessonLinks = useMemo(
    () =>
      lessons.map((lesson) => ({
        href: lesson.href,
        label: lesson.title,
        slug: lesson.slug,
      })),
    [],
  );

  return (
    <aside className="flex min-h-screen w-72 flex-shrink-0 flex-col border-r border-zinc-200 bg-white/80 px-4 py-6 text-sm dark:border-zinc-800 dark:bg-zinc-900/70">
      <Link href="/" className="flex items-center gap-3 px-2 font-semibold text-zinc-900 dark:text-zinc-100">
        <span className="rounded bg-zinc-900 px-2 py-1 text-sm text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900">
          Next 16 Lab
        </span>
        <span className="text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Hands-on training
        </span>
      </Link>

      <div className="mt-8 flex flex-1 flex-col gap-6 overflow-y-auto pr-2">
        <nav className="flex flex-col gap-1">
          <p className="px-2 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Getting started
          </p>
          {baseLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center rounded-md px-2 py-2 transition ${
                  active
                    ? 'bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900'
                    : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <nav className="flex flex-col gap-1">
          <p className="px-2 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Lessons
          </p>
          {lessonLinks.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-2 rounded-md px-2 py-2 transition ${
                  active
                    ? 'bg-zinc-900 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-900'
                    : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800'
                }`}
              >
                <span className="flex-1">{link.label}</span>
                <ProgressBadge slug={link.slug} />
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-auto space-y-3 border-t border-zinc-200 pt-4 text-xs dark:border-zinc-800">
        <p className="px-2 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
          Account
        </p>
        <SignedOut>
          <Link
            href="/sign-in"
            className="flex items-center justify-center rounded-md border border-zinc-300 px-3 py-2 font-medium transition hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
          >
            Sign in
          </Link>
        </SignedOut>
        <SignedIn>
          <div className="flex items-center justify-between rounded-md border border-zinc-200 px-3 py-2 dark:border-zinc-700">
            <span className="text-zinc-600 dark:text-zinc-300">Signed in</span>
            <UserButton
              appearance={{
                variables: { colorPrimary: '#09090b' },
              }}
              afterSignOutUrl="/"
            />
          </div>
        </SignedIn>
      </div>
    </aside>
  );
}

