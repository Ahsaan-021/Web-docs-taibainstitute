import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { ensureStudentTable } from '@/lib/ensureStudentTable';
import { isAdmin } from '@/lib/adminAuth';
import { hashPassword } from '@/lib/password';

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await ensureStudentTable();

  const { id } = await params;
  const body = await request.json().catch(() => ({}));
  const data: { active?: boolean; passwordHash?: string } = {};

  if (typeof body.active === 'boolean') data.active = body.active;
  if (typeof body.password === 'string') {
    if (body.password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters' }, { status: 400 });
    }
    data.passwordHash = hashPassword(body.password);
  }
  if (Object.keys(data).length === 0) {
    return NextResponse.json({ error: 'Nothing to update' }, { status: 400 });
  }

  try {
    await prisma.student.update({ where: { id }, data });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Student not found' }, { status: 404 });
  }
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  await ensureStudentTable();

  const { id } = await params;
  try {
    await prisma.student.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Student not found' }, { status: 404 });
  }
}
