import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ensureStudentTable } from '@/lib/ensureStudentTable';
import { createSiteSession } from '@/lib/jwt';
import { getIp } from '@/lib/adminAuth';
import { hashPassword, verifyPassword } from '@/lib/password';

// Best-effort brute-force limit (per server instance; serverless instances do not share memory).
const attempts = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

// Used to keep response time similar when the username does not exist.
const DUMMY_HASH = hashPassword('dummy-password-for-timing');

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const username = typeof body.username === 'string' ? body.username.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (!username || !password) {
    return NextResponse.json({ error: 'Username and password are required' }, { status: 400 });
  }

  const ip = getIp(request);
  const key = `${ip}:${username}`;
  const now = Date.now();
  const entry = attempts.get(key);
  if (entry && entry.resetAt > now && entry.count >= MAX_ATTEMPTS) {
    return NextResponse.json({ error: 'Too many attempts. Try again in 15 minutes.' }, { status: 429 });
  }

  await ensureStudentTable();
  const student = await prisma.student.findUnique({ where: { username } });
  const ok = verifyPassword(password, student?.passwordHash ?? DUMMY_HASH) && !!student;

  if (!ok || !student) {
    const current = entry && entry.resetAt > now ? entry : { count: 0, resetAt: now + WINDOW_MS };
    current.count += 1;
    attempts.set(key, current);
    return NextResponse.json({ error: 'Invalid username or password' }, { status: 401 });
  }

  if (!student.active) {
    return NextResponse.json({ error: 'This account is disabled. Contact your mentor.' }, { status: 403 });
  }

  attempts.delete(key);
  await prisma.student.update({ where: { id: student.id }, data: { lastLoginAt: new Date() } });

  const token = await createSiteSession(ip, { sid: student.id });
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
