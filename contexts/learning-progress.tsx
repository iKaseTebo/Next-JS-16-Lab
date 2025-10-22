'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';

type LessonStatus = 'not-started' | 'in-progress' | 'completed';

type ProgressMap = Record<string, LessonStatus>;

type LearningProgressContextValue = {
  progress: ProgressMap;
  markLesson: (slug: string, status: LessonStatus) => void;
};

const LearningProgressContext = createContext<LearningProgressContextValue | undefined>(undefined);

/**
 * Very small context that lets us show how Client Components can share state.
 * Every lesson page can call `markLesson` so the nav can react to user activity.
 */
export function LearningProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<ProgressMap>({});

  const markLesson = useCallback((slug: string, status: LessonStatus) => {
    setProgress((prev) => ({
      ...prev,
      [slug]: status,
    }));
  }, []);

  const value = useMemo(
    () => ({
      progress,
      markLesson,
    }),
    [progress, markLesson],
  );

  return <LearningProgressContext.Provider value={value}>{children}</LearningProgressContext.Provider>;
}

/**
 * Tiny helper so components can hook into the shared progress state without repeating boilerplate.
 */
export function useLearningProgress() {
  const ctx = useContext(LearningProgressContext);
  if (!ctx) {
    throw new Error('useLearningProgress must be used within a LearningProgressProvider');
  }

  return ctx;
}

