import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { sendBookingNotification } from '@/lib/brevo';
import { createBooking, getBookings } from '@/lib/mongodb';
import type { Booking } from '@/types';


export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Chưa đăng nhập quản trị' }, { status: 401 });
  }
  const bookings = await getBookings();
  return NextResponse.json({ bookings });
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<Booking>;
    if (!body.fullName || !body.phone) {
      return NextResponse.json(
        { error: 'Vui lòng nhập đầy đủ Họ tên và Số điện thoại' },
        { status: 400 }
      );
    }

    const bookingData: Omit<Booking, '_id'> = {
      fullName: body.fullName.trim(),
      phone: body.phone.trim(),
      email: body.email?.trim() || '',
      carName: body.carName?.trim() || 'Tư vấn chung',
      branchName: body.branchName?.trim() || 'Showroom chính',
      preferredDate: body.preferredDate || new Date().toISOString().slice(0, 10),
      type: body.type === 'service' ? 'service' : 'test-drive',
      note: body.note?.trim() || '',
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    const created = await createBooking(bookingData);
    const emailResult = await sendBookingNotification(created);
    if (!emailResult.sent) {
      console.error('[bookings] Notification email failed:', emailResult.reason);
    }

    return NextResponse.json(
      { booking: created, emailSent: emailResult.sent },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      '[bookings] Request failed:',
      error instanceof Error ? error.message : 'Unknown error'
    );
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Không thể đặt lịch' },
      { status: 500 }
    );
  }
}
