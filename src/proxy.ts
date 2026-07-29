import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const secret = new TextEncoder().encode(
  process.env.AUTH_SECRET || 'fallback-secret-change-me'
);

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith('/admin/') || pathname.startsWith('/api/') || pathname === '/access' || pathname.startsWith('/_next/') || pathname === '/favicon.ico') {
    return NextResponse.next();
  }

  const siteAccess = request.cookies.get('site_access')?.value;
  if (siteAccess) {
    try {
      const { payload } = await jwtVerify(siteAccess, secret);
      if (payload.access === true) return NextResponse.next();
    } catch {}
  }

  const adminSession = request.cookies.get('admin_session')?.value;
  if (adminSession) {
    try {
      const { payload } = await jwtVerify(adminSession, secret);
      if (payload.admin === true) return NextResponse.next();
    } catch {}
  }

  const url = new URL('/access', request.url);
  url.searchParams.set('redirect', pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
