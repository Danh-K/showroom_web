import type { Metadata } from 'next';
import BookingForm from '@/components/BookingForm';
import { BUSINESS_INFO } from '@/lib/business';
import { getBranches, getCars } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: `Đặt Lịch Lái Thử | ${BUSINESS_INFO.brandName}`,
  description: `Đăng ký lái thử xe tại ${BUSINESS_INFO.brandName}, bán xe và giao xe toàn quốc.`,
};

export default async function LaiThuPage({
  searchParams,
}: {
  searchParams: Promise<{ car?: string; promotion?: string; type?: string }>;
}) {
  const [{ car, promotion, type }, cars, branches] = await Promise.all([
    searchParams,
    getCars(),
    getBranches(),
  ]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">Đặt Lịch Lái Thử Xe</h1>
        <p className="text-gray-600 mt-1">
          Trải nghiệm xe cùng chuyên viên tư vấn tại {BUSINESS_INFO.brandName}, đại lý ủy quyền VinFast.
        </p>
      </header>
      <BookingForm
        cars={cars}
        branches={branches}
        defaultType={type === 'service' ? 'service' : 'test-drive'}
        defaultCarName={car || ''}
        defaultNote={promotion ? `Quan tâm ưu đãi/dịch vụ: ${promotion}` : ''}
        title={type === 'service' ? 'Thông tin đặt lịch dịch vụ' : 'Thông tin đặt lịch lái thử'}
      />
    </div>
  );
}
