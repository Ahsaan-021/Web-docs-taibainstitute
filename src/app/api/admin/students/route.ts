import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ensureStudentTable } from '@/lib/ensureStudentTable';
import { isAdmin } from '@/lib/adminAuth';
import { hashPassword } from '@/lib/password';

const USERNAME_RE = /^[a-z0-9._-]{3,32}$/;

export async function GET(request: NextRequest) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await ensureStudentTable();

  const students = await prisma.student.findMany({
    orderBy: { createdAt: 'desc' },
    select: { id: true, username: true, displayName: true, active: true, lastLoginAt: true, createdAt: true },
  });
  return NextResponse.json(students);
}

export async function POST(request: NextRequest) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await ensureStudentTable();

  const body = await request.json().catch(() => ({}));
  const username = typeof body.username === 'string' ? body.username.trim().toLowerCase() : '';
  const password = typeof body.password === 'string' ? body.password : '';
  const displayName = typeof body.displayName === 'string' && body.displayName.trim() ? body.displayName.trim() : null;

  if (!USERNAME_RE.test(username)) {
    return NextResponse.json(
      { error: 'Username must be 3-32 characters: letters, numbers, dot, dash or underscore' },
      { status: 400 }
    );
  }
  if (password.length < 6) {
    return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 });
  }

  const exists = await prisma.student.findUnique({ where: { username } });
  if (exists) return NextResponse.json({ error: 'Username already exists' }, { status: 409 });

  const student = await prisma.student.create({
    data: { username, displayName, passwordHash: hashPassword(password) },
    select: { id: true, username: true, displayName: true, active: true, createdAt: true },
  });
  return NextResponse.json(student, { status: 201 });
}
