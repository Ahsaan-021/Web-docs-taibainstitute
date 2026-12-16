import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { jwtVerify } from 'jose';
import { getAuthSecret } from '@/lib/authSecret';

function clientIp(request: NextRequest) {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1';
}

async function validAdmin(request: NextRequest) {
  const token = request.cookies.get('admin_session')?.value;
  if (!token) return false;
  try {
    const { payload } = await jwtVerify(token, getAuthSecret(), { algorithms: ['HS256'] });
    return payload.admin === true && payload.ip === clientIp(request);
  } catch {
    return false;
  }
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Admin area: enforced on the server, not only in the browser.
  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    if (pathname === '/admin/login') return NextResponse.next();
    if (await validAdmin(request)) return NextResponse.next();
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }
  if (pathname.startsWith('/api/admin/')) {
    const open = pathname === '/api/admin/login' || pathname === '/api/admin/logout';
    if (open || (await validAdmin(request))) return NextResponse.next();
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (pathname.startsWith('/api/') || pathname === '/access' || pathname.startsWith('/_next/') || pathname === '/favicon.ico') {
    return NextResponse.next();
  }

  const siteAccess = request.cookies.get('site_access')?.value;
  if (siteAccess) {
    try {
      const { payload } = await jwtVerify(siteAccess, getAuthSecret(), { algorithms: ['HS256'] });
      if (payload.access === true) return NextResponse.next();
    } catch {}
  }

  if (await validAdmin(request)) return NextResponse.next();

  const url = new URL('/access', request.url);
  url.searchParams.set('redirect', pathname);
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|videos/|docs/).*)'],
};
