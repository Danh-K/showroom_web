import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { updateBookingStatus } from '@/lib/mongodb';
import type { BookingStatus } from '@/types';


export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Chưa đăng nhập quản trị' }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = (await request.json()) as { status?: BookingStatus };
    const status: BookingStatus = body.status === 'contacted' ? 'contacted' : 'pending';
    const ok = await updateBookingStatus(id, status);
    if (!ok) {
      return NextResponse.json({ error: 'Không tìm thấy lịch hẹn' }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Lỗi cập nhật trạng thái' },
      { status: 500 }
    );
  }
}
