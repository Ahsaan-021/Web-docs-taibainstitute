import type { NextRequest } from 'next/server';
import { verifyAdminSession } from '@/lib/jwt';

export function getIp(request: NextRequest) {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1';
}

export async function isAdmin(request: NextRequest) {
  const session = request.cookies.get('admin_session')?.value;
  return !!session && (await verifyAdminSession(session, getIp(request)));
}
