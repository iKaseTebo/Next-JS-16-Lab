'use client';

import { useEffect, useState, useTransition } from 'react';

type FeedbackItem = {
  id: number;
  message: string;
  author: string;
};

type FeedbackResponse = {
  generatedAt: string;
  feedback: FeedbackItem[];
};

/**
 * Fetches feedback using the client runtime to demonstrate CSR patterns with suspense-friendly hooks.
 */
export function FeedbackPanel() {
  const [data, setData] = useState<FeedbackResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    startTransition(async () => {
      try {
        const response = await fetch('/api/feedback', {
          next: { revalidate: 0 },
        });
        const json = (await response.json()) as FeedbackResponse;
        setData(json);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      }
    });
  }, []);

  if (error) {
    return (
      <p className="rounded-md border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-700 dark:text-red-300">
        Failed to load feedback: {error}
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
        <span>Rendering in the browser with fetch()</span>
        <span>{isPending ? 'Loading...' : data ? `Generated ${data.generatedAt}` : 'Idle'}</span>
      </div>
      <ul className="space-y-3">
        {data?.feedback.map((item) => (
          <li
            key={item.id}
            className="rounded-lg border border-zinc-200 bg-white/80 p-4 text-sm dark:border-zinc-700 dark:bg-zinc-900/70"
          >
            <p className="font-medium text-zinc-900 dark:text-zinc-100">{item.author}</p>
            <p className="text-zinc-600 dark:text-zinc-300">{item.message}</p>
          </li>
        )) || (
          <li className="rounded-lg border border-dashed border-zinc-300 p-4 text-sm text-zinc-500 dark:border-zinc-700">
            Waiting for the client to fetch...
          </li>
        )}
      </ul>
    </div>
  );
}

