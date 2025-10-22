import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LessonProgress } from '@/components/lessons/lesson-progress';
import { dynamicTopics } from '@/lib/data';

type TopicParams = {
  topic: string;
};

export function generateStaticParams() {
  // Pre-render each topic at build time so the pages deploy statically.
  return dynamicTopics.map((topic) => ({
    topic: topic.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<TopicParams>;
}): Promise<Metadata> {
  const { topic } = await params;
  const record = dynamicTopics.find((item) => item.slug === topic);

  if (!record) {
    return {
      title: 'Topic not found',
    };
  }

  return {
    title: `${record.title} - Dynamic Routing`,
    description: record.summary,
  };
}

export default async function DynamicTopicPage({
  params,
}: {
  params: Promise<TopicParams>;
}) {
  const { topic } = await params;
  const record = dynamicTopics.find((item) => item.slug === topic);

  if (!record) {
    notFound();
  }

  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <p className="text-sm uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Dynamic route</p>
        <h1 className="text-3xl font-semibold">{record.title}</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-300">{record.summary}</p>
      </header>
      <div className="lesson-card space-y-3">
        <h2 className="text-xl font-semibold">Relevant source files</h2>
        <ul className="list-disc space-y-2 pl-6 text-sm text-zinc-600 dark:text-zinc-300">
          {record.files.map((file) => (
            <li key={file}>
              <code>{file}</code>
            </li>
          ))}
        </ul>
      </div>
      <LessonProgress slug="dynamic" cta="Mark dynamic routing complete" />
    </section>
  );
}
