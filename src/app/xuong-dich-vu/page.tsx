import type { Metadata } from 'next';
import BookingForm from '@/components/BookingForm';
import { BUSINESS_INFO } from '@/lib/business';
import { getBranches, getCars, getPromotions } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: `Showroom & Xưởng Dịch Vụ | ${BUSINESS_INFO.brandName}`,
  description: `${BUSINESS_INFO.showroomDescription}. Đặt lịch bảo dưỡng tại Hóc Môn.`,
};

export default async function XuongDichVuPage() {
  const [branches, cars, promotions] = await Promise.all([
    getBranches(),
    getCars(),
    getPromotions(true),
  ]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-10">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">Showroom &amp; Xưởng Dịch Vụ VinFast OTC Hóc Môn</h1>
        <p className="text-gray-600 mt-1">
          {BUSINESS_INFO.showroomDescription}. Bán xe, giao xe toàn quốc.
        </p>
      </header>

      {promotions.length > 0 && (
        <section className="space-y-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Ưu đãi &amp; Dịch vụ hậu mãi</h2>
            <p className="text-gray-600 mt-1">Thông tin đang được áp dụng tại VinFast OTC Hóc Môn.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {promotions.map((item) => (
              <article
                key={item._id || item.slug}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden"
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full aspect-[16/10] object-cover bg-[#F8F9FA]"
                />
                <div className="p-5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    {item.type === 'promotion' ? 'Ưu đãi' : 'Dịch vụ hậu mãi'}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900 mt-1">{item.title}</h3>
                  <p className="text-sm text-gray-600 mt-2">{item.summary}</p>
                  <p className="text-sm text-gray-700 mt-3 whitespace-pre-line">{item.content}</p>
                  {item.validUntil && (
                    <p className="text-xs text-gray-500 mt-3">
                      Áp dụng đến {new Date(`${item.validUntil}T00:00:00`).toLocaleDateString('vi-VN')}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {branches.map((branch) => (
          <article
            key={branch.name}
            className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm space-y-3"
          >
            <h2 className="text-lg font-bold text-gray-900">{branch.name}</h2>
            <p className="text-sm text-gray-600">📍 {branch.address}</p>
            <p className="text-sm text-gray-600">
              📞 Hotline kinh doanh:{' '}
              <a href={BUSINESS_INFO.salesPhoneTel}>{branch.hotline}</a>
            </p>
            <p className="text-sm text-gray-600">
              Tổng đài:{' '}
              <a href={BUSINESS_INFO.hotlineTel}>{BUSINESS_INFO.hotline}</a>
            </p>
            <p className="text-sm text-gray-600">🕒 {branch.workingHours}</p>
            {branch.mapEmbedUrl && (
              <>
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
                <a
                  href={BUSINESS_INFO.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block text-sm font-semibold text-gray-900 underline underline-offset-4"
                >
                  Chỉ đường đến showroom →
                </a>
              </>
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
