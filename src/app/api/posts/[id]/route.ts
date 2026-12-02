import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { deletePost } from '@/lib/mongodb';


export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Chưa đăng nhập quản trị' }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const ok = await deletePost(id);
    if (!ok) {
      return NextResponse.json({ error: 'Không tìm thấy bài viết' }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Lỗi xóa bài viết' },
      { status: 500 }
    );
  }
}
