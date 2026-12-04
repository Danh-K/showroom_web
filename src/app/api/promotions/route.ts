import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { slugify } from '@/lib/format';
import { createPromotion, getPromotions } from '@/lib/mongodb';
import type { Promotion } from '@/types';

export async function GET(request: NextRequest) {
  const includeInactive = request.nextUrl.searchParams.get('all') === 'true';
  if (includeInactive && !(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Chưa đăng nhập quản trị' }, { status: 401 });
  }
  const promotions = await getPromotions(!includeInactive);
  return NextResponse.json({ promotions });
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Chưa đăng nhập quản trị' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<Promotion>;
    if (!body.title?.trim() || !body.summary?.trim() || !body.content?.trim() || !body.thumbnail?.trim()) {
      return NextResponse.json({ error: 'Vui lòng nhập tiêu đề, mô tả, nội dung và ảnh đại diện' }, { status: 400 });
    }
    if (body.type !== 'promotion' && body.type !== 'service') {
      return NextResponse.json({ error: 'Loại nội dung không hợp lệ' }, { status: 400 });
    }

    const title = body.title.trim();
    const promotion: Omit<Promotion, '_id'> = {
      title,
      slug: body.slug?.trim() || slugify(title),
      type: body.type,
      summary: body.summary.trim(),
      content: body.content.trim(),
      thumbnail: body.thumbnail.trim(),
      validUntil: body.validUntil?.trim() || '',
      isActive: body.isActive !== false,
      createdAt: new Date().toISOString(),
    };
    const created = await createPromotion(promotion);
    return NextResponse.json({ promotion: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Không thể tạo ưu đãi/dịch vụ' },
      { status: 500 }
    );
  }
}
