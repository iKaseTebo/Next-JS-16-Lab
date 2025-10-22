'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const submissionSchema = z.object({
  name: z.string().min(2, 'Please add your first name.'),
  message: z.string().min(10, 'Tell us a bit more (10+ characters).'),
});

export type LessonFeedback = {
  name: string;
  message: string;
  createdAt: string;
};

export type FormState = {
  ok: boolean;
  message?: string;
  fieldErrors?: Record<string, string[]>;
};

const submissions: LessonFeedback[] = [];

/**
 * Server Action that validates form data with Zod, stores it in memory, and revalidates the page.
 */
export async function recordLessonFeedback(
  _prevState: FormState | undefined,
  formData: FormData,
): Promise<FormState> {
  const data = {
    name: formData.get('name'),
    message: formData.get('message'),
  };

  const parsed = submissionSchema.safeParse(data);

  if (!parsed.success) {
    return {
      ok: false,
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  submissions.unshift({
    ...parsed.data,
    createdAt: new Date().toISOString(),
  });

  // Re-render the /learn/forms page so it shows the new message.
  revalidatePath('/learn/forms');

  return {
    ok: true,
    message: 'Thanks for the feedback! Refresh the page to see it without JavaScript.',
  };
}

/**
 * Helper for the Server Component page to read the in-memory submissions.
 */
export async function getLessonSubmissions() {
  return [...submissions];
}

