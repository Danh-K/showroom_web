import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { slugify } from '@/lib/format';
import { createCar, getCars } from '@/lib/mongodb';
import type { Car } from '@/types';


export async function GET(request: NextRequest) {
  const featured = request.nextUrl.searchParams.get('featured') === 'true';
  const cars = await getCars(featured);
  return NextResponse.json({ cars });
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Chưa đăng nhập quản trị' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<Car>;
    if (!body.name || !body.category || !body.price || !body.thumbnail) {
      return NextResponse.json(
        { error: 'Thiếu thông tin bắt buộc (name, category, price, thumbnail)' },
        { status: 400 }
      );
    }

    const car: Omit<Car, '_id'> = {
      name: body.name.trim(),
      slug: body.slug?.trim() || slugify(body.name),
      category: body.category,
      usageType: body.usageType === 'service' ? 'service' : 'personal',
      range: body.range?.trim() || 'Đang cập nhật',
      price: Number(body.price),
      thumbnail: body.thumbnail.trim(),
      gallery: Array.isArray(body.gallery) && body.gallery.length > 0 ? body.gallery : [body.thumbnail.trim()],
      specs: {
        engine: body.specs?.engine || 'Đang cập nhật',
        power: body.specs?.power || 'Đang cập nhật',
        transmission: body.specs?.transmission || 'Tự động',
        dimensions: body.specs?.dimensions || 'Đang cập nhật',
        fuelConsumption: body.specs?.fuelConsumption || 'Đang cập nhật',
        seats: Number(body.specs?.seats) || 5,
      },
      description: body.description?.trim() || '',
      isFeatured: Boolean(body.isFeatured),
      createdAt: new Date().toISOString(),
    };

    const created = await createCar(car);
    return NextResponse.json({ car: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Không thể thêm xe mới' },
      { status: 500 }
    );
  }
}
