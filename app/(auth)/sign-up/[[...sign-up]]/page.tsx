'use client';

import { SignUp } from '@clerk/nextjs';

export default function SignUpPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-100">Create an account</h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-300">
        Clerk handles email verification, password resets, and OAuth flows. You can tweak appearance
        or routes in <code>.env</code>.
      </p>
      <SignUp routing="path" />
    </div>
  );
}

