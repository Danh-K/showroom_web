import type { Metadata } from 'next';
import BookingForm from '@/components/BookingForm';
import { getBranches, getCars } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Xưởng Dịch Vụ & Hệ Thống Chi Nhánh | Dream Vehicle',
  description: 'Danh sách showroom, xưởng bảo dưỡng chính hãng kèm bản đồ chỉ đường và đặt lịch bảo dưỡng trực tuyến.',
};

export default async function XuongDichVuPage() {
  const [branches, cars] = await Promise.all([getBranches(), getCars()]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-10">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">Xưởng Dịch Vụ & Chi Nhánh</h1>
        <p className="text-gray-600 mt-1">
          Hệ thống showroom và xưởng bảo dưỡng chuẩn hãng, phụ tùng chính hãng 100%.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {branches.map((branch) => (
          <article
            key={branch.name}
            className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-3"
          >
            <h2 className="text-lg font-bold text-gray-900">{branch.name}</h2>
            <p className="text-sm text-gray-600">📍 {branch.address}</p>
            <p className="text-sm text-gray-600">📞 Hotline: {branch.hotline}</p>
            <p className="text-sm text-gray-600">🕒 {branch.workingHours}</p>
            {branch.mapEmbedUrl && (
              <iframe
                src={branch.mapEmbedUrl}
                width="100%"
                height="220"
                style={{ border: 0, borderRadius: '10px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={branch.name}
              />
            )}
          </article>
        ))}
      </div>

      <BookingForm
        cars={cars}
        branches={branches}
        defaultType="service"
        title="Đặt Lịch Bảo Dưỡng / Sửa Chữa"
      />
    </div>
  );
}
