import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { verifyAdminSession } from '@/lib/jwt';
import { randomBytes } from 'crypto';

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || '127.0.0.1';
  const session = request.cookies.get('admin_session')?.value;

  if (!session || !(await verifyAdminSession(session, ip))) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { studentName, ipAddress, expiresInHours } = await request.json();

  const code = randomBytes(4).toString('hex').toUpperCase();
  const expiresAt = new Date(Date.now() + (expiresInHours || 24) * 60 * 60 * 1000);

  const record = await prisma.accessCode.create({
    data: {
      code,
      studentName: studentName || null,
      ipAddress: ipAddress || null,
      expiresAt,
    },
  });

  return NextResponse.json({ code: record.code, expiresAt: record.expiresAt });
}
