import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { createSiteSession } from '@/lib/jwt';
import { isLocked, recordFailure } from '@/lib/loginThrottle';

export async function POST(request: NextRequest) {
  const { name, code } = await request.json();
  if (!code || typeof code !== 'string') {
    return NextResponse.json({ error: 'Code is required' }, { status: 400 });
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1';

  const lockKey = `code:${ip}`;
  if (await isLocked(lockKey)) {
    return NextResponse.json({ error: 'Too many attempts. Try again in 15 minutes.' }, { status: 429 });
  }

  const record = await prisma.accessCode.findUnique({ where: { code: code.trim().toUpperCase() } });

  if (!record) {
    await recordFailure(lockKey);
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
    data: { used: true, usedAt: new Date(), usedByIp: ip, studentName: name || null },
  });

  const token = await createSiteSession(ip);

  const response = NextResponse.json({ ok: true });
  response.cookies.set('site_access', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24,
  });

  return response;
}
