import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminSession } from '@/lib/jwt';

export async function GET(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1';
  const session = request.cookies.get('admin_session')?.value;

  if (!session || !(await verifyAdminSession(session, ip))) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }

  return NextResponse.json({ ok: true });
}
