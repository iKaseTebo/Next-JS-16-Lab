'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { recordLessonFeedback, type FormState } from '@/app/learn/forms/actions';

const initialState: FormState = {
  ok: false,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
    >
      {pending ? 'Sending...' : 'Send feedback'}
    </button>
  );
}

export function LessonFeedbackForm() {
  const [state, formAction] = useActionState(recordLessonFeedback, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-2">
        <label htmlFor="name" className="block text-sm font-medium text-zinc-700 dark:text-zinc-200">
          First name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          placeholder="Ada"
          aria-describedby={state.fieldErrors?.name ? 'name-error' : undefined}
        />
        {state.fieldErrors?.name ? (
          <p id="name-error" className="text-xs text-red-500">
            {state.fieldErrors.name.join(', ')}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <label
          htmlFor="message"
          className="block text-sm font-medium text-zinc-700 dark:text-zinc-200"
        >
          Feedback
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          placeholder="Server Actions feel great because..."
          aria-describedby={state.fieldErrors?.message ? 'message-error' : undefined}
        />
        {state.fieldErrors?.message ? (
          <p id="message-error" className="text-xs text-red-500">
            {state.fieldErrors.message.join(', ')}
          </p>
        ) : null}
      </div>

      <div className="flex items-center justify-between">
        <SubmitButton />
        {state.message ? <p className="text-xs text-emerald-600 dark:text-emerald-300">{state.message}</p> : null}
      </div>
    </form>
  );
}

