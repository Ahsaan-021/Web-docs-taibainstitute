import { NextRequest, NextResponse } from 'next/server';
import { isAdmin } from '@/lib/adminAuth';
import { isWpCourseLive, setSetting, WP_COURSE_LIVE_KEY } from '@/lib/siteSettings';
import { revalidatePath } from 'next/cache';

export async function GET(request: NextRequest) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  return NextResponse.json({ live: await isWpCourseLive() });
}

export async function POST(request: NextRequest) {
  if (!(await isAdmin(request))) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  const b = await request.json().catch(() => ({}));
  await setSetting(WP_COURSE_LIVE_KEY, b.live === true ? 'true' : 'false');
  revalidatePath('/wordpress-course');
  return NextResponse.json({ live: b.live === true });
}
