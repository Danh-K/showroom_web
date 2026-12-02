import type { Metadata } from 'next';
import BookingForm from '@/components/BookingForm';
import { getBranches, getCars } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Liên Hệ Tư Vấn | Dream Vehicle',
  description: 'Liên hệ hotline, Zalo hoặc gửi form tư vấn mua xe, trả góp và bảo dưỡng tại Dream Vehicle.',
};

export default async function LienHePage() {
  const [cars, branches] = await Promise.all([getCars(), getBranches()]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">Liên Hệ Tư Vấn</h1>
        <p className="text-gray-600 mt-1">
          Đội ngũ chuyên viên sẵn sàng hỗ trợ báo giá lăn bánh, lãi suất trả góp và đặt lịch hẹn.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-200">
          <div className="text-sm text-gray-500">Hotline Kinh Doanh</div>
          <a href="tel:0901234567" className="text-xl font-bold text-gray-900 mt-1 block">
            0901 234 567
          </a>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-200">
          <div className="text-sm text-gray-500">Chat Zalo Nhanh</div>
          <a
            href="https://zalo.me/0901234567"
            target="_blank"
            rel="noreferrer"
            className="text-xl font-bold text-blue-700 mt-1 block"
          >
            Zalo Official →
          </a>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-200">
          <div className="text-sm text-gray-500">Email CSKH</div>
          <a href="mailto:sales@dreamvehicle.vn" className="text-lg font-bold text-gray-900 mt-1 block">
            sales@dreamvehicle.vn
          </a>
        </div>
      </div>

      <BookingForm
        cars={cars}
        branches={branches}
        defaultType="test-drive"
        title="Gửi Yêu Cầu Tư Vấn Trực Tuyến"
      />
    </div>
  );
}
