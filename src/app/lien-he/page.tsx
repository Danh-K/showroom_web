import type { Metadata } from 'next';
import BookingForm from '@/components/BookingForm';
import { BUSINESS_INFO } from '@/lib/business';
import { getBranches, getCars } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: `Liên Hệ Tư Vấn | ${BUSINESS_INFO.brandName}`,
  description: `${BUSINESS_INFO.showroomDescription}. Liên hệ hotline, Zalo hoặc gửi yêu cầu tư vấn.`,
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-200">
          <div className="text-sm text-gray-500">Hotline Tổng đài</div>
          <a href={BUSINESS_INFO.hotlineTel} className="text-xl font-bold text-gray-900 mt-1 block">
            {BUSINESS_INFO.hotline}
          </a>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-200">
          <div className="text-sm text-gray-500">Hotline Kinh Doanh</div>
          <a href={BUSINESS_INFO.salesPhoneTel} className="text-xl font-bold text-gray-900 mt-1 block">
            {BUSINESS_INFO.salesPhone}
          </a>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-gray-200">
          <div className="text-sm text-gray-500">Chat Zalo Nhanh</div>
          <a
            href={BUSINESS_INFO.zaloUrl}
            target="_blank"
            rel="noreferrer"
            className="text-xl font-bold text-gray-900 mt-1 block"
          >
            Zalo Official →
          </a>
        </div>
        <div className="min-w-0 bg-white p-5 rounded-2xl border border-gray-200">
          <div className="text-sm text-gray-500">Email CSKH</div>
          <a
            href={`mailto:${BUSINESS_INFO.email}`}
            className="mt-1 block break-all text-base font-bold text-gray-900"
          >
            {BUSINESS_INFO.email}
          </a>
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-gray-200">
        <h2 className="font-bold text-gray-900">Showroom &amp; Xưởng dịch vụ</h2>
        <p className="text-sm text-gray-600 mt-1">{BUSINESS_INFO.showroomAddress}</p>
        <a
          href={BUSINESS_INFO.directionsUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-block mt-2 text-sm font-semibold text-gray-900 underline underline-offset-4"
        >
          Chỉ đường đến showroom →
        </a>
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
