import { NextRequest, NextResponse } from 'next/server';
import { createHash, timingSafeEqual } from 'crypto';
import { createAdminSession, ADMIN_SESSION_MAX_AGE } from '@/lib/jwt';
import { getIp } from '@/lib/adminAuth';
import { isLocked, recordFailure, clearFailures } from '@/lib/loginThrottle';
import { verifyTotp } from '@/lib/totp';

function safeEqual(a: string, b: string) {
  const ha = createHash('sha256').update(a).digest();
  const hb = createHash('sha256').update(b).digest();
  return timingSafeEqual(ha, hb);
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function POST(request: NextRequest) {
  // Same-origin only: blocks cross-site form posts.
  const origin = request.headers.get('origin');
  if (origin && origin !== request.nextUrl.origin) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    return NextResponse.json({ error: 'Admin login is not configured' }, { status: 500 });
  }

  const ip = getIp(request);
  const lockKey = `admin:${ip}`;

  if (await isLocked(lockKey)) {
    return NextResponse.json({ error: 'Too many attempts. Try again in 15 minutes.' }, { status: 429 });
  }

  const body = await request.json().catch(() => ({}));
  const password = typeof body.password === 'string' ? body.password : '';
  const code = typeof body.code === 'string' ? body.code.replace(/\s+/g, '') : '';

  const totpSecret = process.env.ADMIN_TOTP_SECRET;
  const passwordOk = password.length > 0 && safeEqual(password, adminPassword);

  if (passwordOk && totpSecret && !code) {
    // Password is right but the authenticator code is still needed (no failure counted).
    return NextResponse.json({ needCode: true }, { status: 401 });
  }

  const codeOk = !totpSecret || verifyTotp(totpSecret, code);

  if (!passwordOk || !codeOk) {
    await recordFailure(lockKey);
    await sleep(800);
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }

  await clearFailures(lockKey);
  const token = await createAdminSession(ip);

  const response = NextResponse.json({ ok: true });
  response.cookies.set('admin_session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: ADMIN_SESSION_MAX_AGE,
  });
  return response;
}
