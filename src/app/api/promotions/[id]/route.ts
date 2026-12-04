import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { deletePromotion, updatePromotion } from '@/lib/mongodb';
import type { Promotion } from '@/types';

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Chưa đăng nhập quản trị' }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = (await request.json()) as Partial<Promotion>;
    const update: Partial<Promotion> = {};
    if (body.title !== undefined) update.title = body.title.trim();
    if (body.slug !== undefined) update.slug = body.slug.trim();
    if (body.type !== undefined) {
      if (body.type !== 'promotion' && body.type !== 'service') {
        return NextResponse.json({ error: 'Loại nội dung không hợp lệ' }, { status: 400 });
      }
      update.type = body.type;
    }
    if (body.summary !== undefined) update.summary = body.summary.trim();
    if (body.content !== undefined) update.content = body.content.trim();
    if (body.thumbnail !== undefined) update.thumbnail = body.thumbnail.trim();
    if (body.validUntil !== undefined) update.validUntil = body.validUntil.trim();
    if (body.isActive !== undefined) update.isActive = Boolean(body.isActive);

    const ok = await updatePromotion(id, update);
    if (!ok) {
      return NextResponse.json({ error: 'Không tìm thấy ưu đãi/dịch vụ' }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Lỗi cập nhật ưu đãi/dịch vụ' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Chưa đăng nhập quản trị' }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const ok = await deletePromotion(id);
    if (!ok) {
      return NextResponse.json({ error: 'Không tìm thấy ưu đãi/dịch vụ' }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Lỗi xóa ưu đãi/dịch vụ' },
      { status: 500 }
    );
  }
}
