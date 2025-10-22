'use client';

import { useEffect } from 'react';
import { useLearningProgress } from '@/contexts/learning-progress';

type LessonProgressProps = {
  slug: string;
  cta?: string;
};

/**
 * When mounted, marks the given lesson as "in-progress" and renders a completion button.
 * This keeps the context example lightweight but still interactive.
 */
export function LessonProgress({ slug, cta = 'Mark lesson complete' }: LessonProgressProps) {
  const { markLesson } = useLearningProgress();

  useEffect(() => {
    markLesson(slug, 'in-progress');
  }, [slug, markLesson]);

  return (
    <button
      type="button"
      onClick={() => markLesson(slug, 'completed')}
      className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-500/20 dark:text-emerald-200"
    >
      {cta}
    </button>
  );
}

