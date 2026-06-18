import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export const config = {
  matcher: ['/blog', '/blog/:path*'],
};

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  // Don't redirect static assets that live under /public/blog/* (e.g. blog post images).
  if (/\.[^/]+$/.test(url.pathname)) return NextResponse.next();
  url.pathname = url.pathname.replace(/^\/blog/, '/writing') || '/writing';
  return NextResponse.redirect(url, 308);
}
