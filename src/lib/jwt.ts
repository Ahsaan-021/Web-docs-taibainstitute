import { SignJWT, jwtVerify } from 'jose';

import { getAuthSecret } from '@/lib/authSecret';

const ADMIN_SESSION_HOURS = 8;

export const ADMIN_SESSION_MAX_AGE = 60 * 60 * ADMIN_SESSION_HOURS;

export async function createSiteSession(ip: string, extra: Record<string, string> = {}) {
  const token = await new SignJWT({ access: true, ip, ...extra })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('24h')
    .setIssuedAt()
    .sign(getAuthSecret());
  return token;
}

export async function verifySiteSession(token: string) {
  try {
    const { payload } = await jwtVerify(token, getAuthSecret(), { algorithms: ['HS256'] });
    return payload.access === true;
  } catch {
    return false;
  }
}

export async function createAdminSession(ip: string) {
  const token = await new SignJWT({ admin: true, ip })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime(`${ADMIN_SESSION_HOURS}h`)
    .setIssuedAt()
    .sign(getAuthSecret());
  return token;
}

export async function verifyAdminSession(token: string, ip: string) {
  try {
    const { payload } = await jwtVerify(token, getAuthSecret(), { algorithms: ['HS256'] });
    return payload.admin === true && payload.ip === ip;
  } catch {
    return false;
  }
}
