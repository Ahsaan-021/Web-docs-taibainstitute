import { NextResponse } from 'next/server';

export async function POST() {
  const response = NextResponse.json({ ok: true });
  for (const name of ['site_access', 'admin_session']) {
    response.cookies.set(name, '', { httpOnly: true, path: '/', maxAge: 0 });
  }
  return response;
}
