import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createSession } from '@/lib/jwt';

export async function POST(request: NextRequest) {
  const { code } = await request.json();
  if (!code || typeof code !== 'string') {
    return NextResponse.json({ error: 'Code is required' }, { status: 400 });
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1';

  const record = await prisma.accessCode.findUnique({ where: { code: code.trim() } });

  if (!record) {
    return NextResponse.json({ error: 'Invalid code' }, { status: 401 });
  }

  if (record.used) {
    return NextResponse.json({ error: 'Code already used' }, { status: 401 });
  }

  if (new Date() > record.expiresAt) {
    return NextResponse.json({ error: 'Code expired' }, { status: 401 });
  }

  if (record.ipAddress && record.ipAddress !== ip) {
    return NextResponse.json({ error: 'Code not valid for this IP' }, { status: 401 });
  }

  await prisma.accessCode.update({
    where: { id: record.id },
    data: { used: true, usedAt: new Date(), usedByIp: ip },
  });

  const token = await createSession(ip);

  const response = NextResponse.json({ ok: true });
  response.cookies.set('admin_session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24,
  });

  return response;
}
