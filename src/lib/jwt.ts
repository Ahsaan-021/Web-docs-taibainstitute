import { SignJWT, jwtVerify } from 'jose';

const secret = new TextEncoder().encode(
  process.env.AUTH_SECRET || 'fallback-secret-change-me'
);

export async function createSiteSession(ip: string, extra: Record<string, string> = {}) {
  const token = await new SignJWT({ access: true, ip, ...extra })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('24h')
    .setIssuedAt()
    .sign(secret);
  return token;
}

export async function verifySiteSession(token: string) {
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload.access === true;
  } catch {
    return false;
  }
}

export async function createAdminSession(ip: string) {
  const token = await new SignJWT({ admin: true, ip })
    .setProtectedHeader({ alg: 'HS256' })
    .setExpirationTime('24h')
    .setIssuedAt()
    .sign(secret);
  return token;
}

export async function verifyAdminSession(token: string, ip: string) {
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload.admin === true && payload.ip === ip;
  } catch {
    return false;
  }
}
