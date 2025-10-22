import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Learning Path',
  description: 'Deep dive into each core Next.js 16 concept with runnable examples and explanations.',
};

export default function LearnLayout({ children }: { children: React.ReactNode }) {
  return <div className="space-y-10">{children}</div>;
}
