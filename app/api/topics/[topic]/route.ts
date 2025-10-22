import { NextResponse } from 'next/server';
import { dynamicTopics } from '@/lib/data';

/**
 * Dynamic Route Handler that proves API routes still follow the file-system convention.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ topic: string }> },
) {
  const { topic } = await params;
  const found = dynamicTopics.find((item) => item.slug === topic);

  if (!found) {
    return NextResponse.json({ error: 'Topic not found' }, { status: 404 });
  }

  return NextResponse.json(found);
}

