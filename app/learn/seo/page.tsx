import { LessonProgress } from '@/components/lessons/lesson-progress';

export const metadata = {
  title: 'SEO and Metadata',
  description: 'Use the Metadata API, viewport settings, and OG image routes to keep pages discoverable.',
};

export default function SEOLessonPage() {
  return (
    <section className="space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold">SEO, Metadata, and Open Graph</h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-300">
          The App Router replaces legacy <code>next/head</code> calls with a strongly-typed Metadata
          API. Every layout or page can export a <code>metadata</code> object or <code>generateMetadata</code> function.
          Dynamic routes can even fetch data before returning SEO tags.
        </p>
      </header>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Global metadata (app/layout.tsx)</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Our root layout sets <code>metadata</code> and <code>viewport</code>, establishing defaults for every page.
          Child routes can override the title using the template pattern.
        </p>
        <pre className="rounded-lg bg-zinc-900/90 p-4 text-xs text-zinc-100">
{`export const metadata: Metadata = {
  title: {
    default: 'Next 16 Lab',
    template: '%s - Next 16 Lab',
  },
  description: 'Hands-on curriculum...',
};`}
        </pre>
      </div>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Dynamic metadata with generateMetadata</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          The dynamic routes lesson uses <code>generateStaticParams</code> plus <code>generateMetadata</code> to customise
          SEO per topic. Next.js ensures metadata is evaluated during build for static paths and at request time for
          dynamic paths.
        </p>
        <pre className="rounded-lg bg-zinc-900/90 p-4 text-xs text-zinc-100">
{`export async function generateMetadata({ params }) {
  const topic = await loadTopic(params.topic)
  return {
    title: \`\${topic.title} - Dynamic Routing\`,
    description: topic.summary,
  }
}`}
        </pre>
      </div>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Open Graph image route</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Instead of storing a static PNG we added <code>app/opengraph-image.tsx</code>. This special file runs on the Edge
          runtime and returns an <code>ImageResponse</code>, so sharing links on Slack or X renders a dynamic preview.
        </p>
        <pre className="rounded-lg bg-zinc-900/90 p-4 text-xs text-zinc-100">
{`export default function OpengraphImage() {
  return new ImageResponse(<div>Next 16 Lab</div>, {
    width: 1200,
    height: 630,
  })
}`}
        </pre>
      </div>

      <div className="lesson-card space-y-4">
        <h2 className="text-xl font-semibold">Structured data tip</h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-300">
          Add structured data by returning the <code>other</code> field from <code>metadata</code> or directly embedding
          JSON-LD in a component. For example, <code>metadata.other</code> can hold a <code>{'{ \"script:type\": \"application/ld+json\" }'}</code>
          entry to describe your organisation.
        </p>
      </div>

      <LessonProgress slug="seo" />
    </section>
  );
}
