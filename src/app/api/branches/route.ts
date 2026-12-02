import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { createBranch, getBranches } from '@/lib/mongodb';
import type { Branch } from '@/types';


export async function GET() {
  const branches = await getBranches();
  return NextResponse.json({ branches });
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Chưa đăng nhập quản trị' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<Branch>;
    if (!body.name || !body.address || !body.hotline) {
      return NextResponse.json(
        { error: 'Thiếu thông tin chi nhánh (name, address, hotline)' },
        { status: 400 }
      );
    }

    const created = await createBranch({
      name: body.name.trim(),
      address: body.address.trim(),
      hotline: body.hotline.trim(),
      workingHours: body.workingHours?.trim() || '08:00 - 18:00',
      mapEmbedUrl: body.mapEmbedUrl?.trim() || '',
    });

    return NextResponse.json({ branch: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Không thể thêm chi nhánh' },
      { status: 500 }
    );
  }
}
