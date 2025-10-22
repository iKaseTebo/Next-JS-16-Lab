import { NextResponse } from 'next/server';
import { getLessonFeedback } from '@/lib/data';

export const runtime = 'edge';

/**
 * Route Handler that powers the client-side rendering lesson.
 * Because the handler runs on the Edge runtime it is fast to cold-start and close to the user.
 */
export async function GET() {
  const feedback = await getLessonFeedback();

  return NextResponse.json({
    generatedAt: new Date().toISOString(),
    feedback,
  });
}

