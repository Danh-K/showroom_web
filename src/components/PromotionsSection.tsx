'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { optimizeCloudinaryUrl } from '@/lib/format';
import type { Promotion } from '@/types';

interface PromotionsSectionProps {
  promotions: Promotion[];
}

export default function PromotionsSection({ promotions }: PromotionsSectionProps) {
  const [selectedPromotion, setSelectedPromotion] = useState<Promotion | null>(null);

  useEffect(() => {
    if (!selectedPromotion) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedPromotion(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPromotion]);

  if (promotions.length === 0) return null;

  const bookingHref = selectedPromotion
    ? `/lai-thu?promotion=${encodeURIComponent(selectedPromotion.title)}&type=${
        selectedPromotion.type === 'service' ? 'service' : 'test-drive'
      }`
    : '/lai-thu';

  return (
    <>
      <section className="py-16 md:py-20 bg-[#F8F9FA] border-b border-[#E4E4E7]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">
              Đặc quyền khách hàng
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#0A0A0A] mt-1 tracking-tight">
              Ưu Đãi &amp; Dịch Vụ Hậu Mãi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {promotions.map((promotion) => (
              <button
                key={promotion._id || promotion.slug}
                type="button"
                onClick={() => setSelectedPromotion(promotion)}
                className="card-3d overflow-hidden flex flex-col text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                <div className="aspect-video w-full flex items-center justify-center overflow-hidden bg-[#F4F4F5]">
                  {promotion.thumbnail ? (
                    <img
                      src={optimizeCloudinaryUrl(promotion.thumbnail, 800)}
                      alt={promotion.title}
                      className="w-full h-full object-contain p-2"
                    />
                  ) : (
                    <span className="text-sm text-zinc-500">Chưa có hình ảnh</span>
                  )}
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="inline-block w-fit px-3 py-1 rounded-full bg-[#F4F4F5] border border-[#D4D4D8] text-[#18181B] text-xs font-semibold mb-4">
                    {promotion.type === 'promotion' ? 'Ưu đãi' : 'Dịch vụ hậu mãi'}
                  </span>
                  <h3 className="text-lg font-bold text-[#0A0A0A] mb-2">{promotion.title}</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed flex-1">
                    {promotion.summary}
                  </p>
                  {promotion.validUntil && (
                    <p className="text-xs text-zinc-500 mt-4">
                      Áp dụng đến{' '}
                      {new Date(`${promotion.validUntil}T00:00:00`).toLocaleDateString('vi-VN')}
                    </p>
                  )}
                  <span className="text-sm font-bold text-[#0A0A0A] mt-5">
                    Xem chi tiết <span aria-hidden="true">→</span>
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {selectedPromotion && (
        <div
          className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/60 p-4"
          onClick={() => setSelectedPromotion(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="promotion-dialog-title"
            className="surface-3d w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 p-5 md:p-7 pb-0">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#F4F4F5] border border-[#D4D4D8] text-[#18181B] text-xs font-semibold mb-3">
                  {selectedPromotion.type === 'promotion' ? 'Ưu đãi' : 'Dịch vụ hậu mãi'}
                </span>
                <h2
                  id="promotion-dialog-title"
                  className="text-xl md:text-2xl font-extrabold text-[#0A0A0A]"
                >
                  {selectedPromotion.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPromotion(null)}
                aria-label="Đóng chi tiết"
                className="w-9 h-9 shrink-0 rounded-full border border-[#D4D4D8] text-zinc-700 hover:bg-[#F4F4F5] font-bold"
              >
                ×
              </button>
            </div>

            {selectedPromotion.thumbnail && (
              <div className="aspect-video mx-5 md:mx-7 mt-5 flex items-center justify-center overflow-hidden rounded-xl bg-[#F4F4F5]">
                <img
                  src={optimizeCloudinaryUrl(selectedPromotion.thumbnail, 1000)}
                  alt={selectedPromotion.title}
                  className="w-full h-full object-contain p-2"
                />
              </div>
            )}

            <div className="p-5 md:p-7 space-y-4">
              <p className="text-sm font-semibold text-zinc-700">{selectedPromotion.summary}</p>
              <div className="text-sm text-zinc-600 leading-relaxed whitespace-pre-line">
                {selectedPromotion.content}
              </div>
              {selectedPromotion.validUntil && (
                <p className="text-xs text-zinc-500">
                  Áp dụng đến{' '}
                  {new Date(`${selectedPromotion.validUntil}T00:00:00`).toLocaleDateString('vi-VN')}
                </p>
              )}
              <Link
                href={bookingHref}
                className="btn-primary w-full py-3"
                onClick={() => setSelectedPromotion(null)}
              >
                Nhận ưu đãi / Đặt lịch ngay
              </Link>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
