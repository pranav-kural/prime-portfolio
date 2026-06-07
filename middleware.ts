import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export const config = {
  matcher: ['/blog', '/blog/:path*'],
};

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = url.pathname.replace(/^\/blog/, '/writing') || '/writing';
  return NextResponse.redirect(url, 308);
}
