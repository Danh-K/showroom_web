import type { Metadata } from 'next';
import BookingForm from '@/components/BookingForm';
import { getBranches, getCars } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Đặt Lịch Lái Thử | Dream Vehicle',
  description: 'Đăng ký lái thử xe miễn phí tại showroom Dream Vehicle hoặc yêu cầu mang xe đến tận nhà.',
};

export default async function LaiThuPage({
  searchParams,
}: {
  searchParams: Promise<{ car?: string }>;
}) {
  const [{ car }, cars, branches] = await Promise.all([
    searchParams,
    getCars(),
    getBranches(),
  ]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">Đặt Lịch Lái Thử Xe</h1>
        <p className="text-gray-600 mt-1">
          Trải nghiệm cảm giác lái thực tế cùng chuyên viên tư vấn kỹ thuật của Dream Vehicle.
        </p>
      </header>
      <BookingForm
        cars={cars}
        branches={branches}
        defaultType="test-drive"
        defaultCarName={car || ''}
        title="Thông tin đặt lịch lái thử"
      />
    </div>
  );
}
