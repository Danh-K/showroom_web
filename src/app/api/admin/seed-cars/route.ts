import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { replaceCarsWithSeedData } from '@/lib/mongodb';

export async function POST() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Chưa đăng nhập quản trị' }, { status: 401 });
  }

  try {
    const replacedCount = await replaceCarsWithSeedData();
    return NextResponse.json({ ok: true, replacedCount });
  } catch (error) {
    console.error(
      '[admin/seed-cars] Replacement failed:',
      error instanceof Error ? error.message : 'Unknown error'
    );
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Không thể cập nhật danh sách xe' },
      { status: 500 }
    );
  }
}
