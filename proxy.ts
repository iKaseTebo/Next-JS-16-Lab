import { clerkMiddleware } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';

/**
 * Next.js 16 renames middleware to proxy. The API stays the same, so we can reuse Clerk's helper.
 * This file shows how to selectively protect routes and fall back to the default response.
 */
export default clerkMiddleware(async (auth, req) => {
  // Example: lock everything under /learn/auth behind Clerk, but leave marketing routes open.
  if (req.nextUrl.pathname.startsWith('/learn/authenticated')) {
    await auth.protect();
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip static assets and the API auth callback.
    '/((?!_next/static|_next/image|favicon.ico|opengraph-image).*)',
  ],
};
