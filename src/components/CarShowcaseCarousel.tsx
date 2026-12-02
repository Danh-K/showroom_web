'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { formatVND, optimizeCloudinaryUrl } from '@/lib/format';
import type { Car, CarUsageType } from '@/types';

interface CarShowcaseCarouselProps {
  cars: Car[];
}

export default function CarShowcaseCarousel({ cars }: CarShowcaseCarouselProps) {
  const [activeTab, setActiveTab] = useState<CarUsageType>('personal');
  const [activeIndex, setActiveIndex] = useState(0);

  const tabCars = useMemo(() => {
    const filtered = cars.filter((c) => (c.usageType || 'personal') === activeTab);
    return filtered.length > 0 ? filtered : cars;
  }, [cars, activeTab]);

  const safeIndex = tabCars.length > 0 ? activeIndex % tabCars.length : 0;
  const activeCar = tabCars[safeIndex];

  const handleTabChange = (tab: CarUsageType) => {
    setActiveTab(tab);
    setActiveIndex(0);
  };

  const handlePrev = () => {
    if (tabCars.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + tabCars.length) % tabCars.length);
  };

  const handleNext = () => {
    if (tabCars.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % tabCars.length);
  };

  // Compute centered horizontal model list so the selected car sits in the center
  const visibleTabs = useMemo(() => {
    const count = tabCars.length;
    if (count === 0) return [];
    if (count <= 2) {
      return tabCars.map((car, idx) => ({ car, idx, isCenter: idx === safeIndex }));
    }
    const offsets = count >= 5 ? [-2, -1, 0, 1, 2] : [-1, 0, 1];
    return offsets.map((offset) => {
      const idx = (safeIndex + offset + count) % count;
      return { car: tabCars[idx], idx, isCenter: offset === 0 };
    });
  }, [tabCars, safeIndex]);

  if (!activeCar) return null;

  return (
    <section id="car-showcase" className="bg-white py-14 md:py-20 border-b border-[#E4E4E7]">
      <div className="max-w-6xl mx-auto px-4">
        {/* Hàng 1: Bộ chuyển tab Xe cá nhân / Xe dịch vụ */}
        <div className="flex justify-center items-center gap-3 mb-7">
          <button
            type="button"
            onClick={() => handleTabChange('personal')}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 border ${
              activeTab === 'personal'
                ? 'bg-[#0A0A0A] border-[#0A0A0A] text-white shadow-[0_4px_14px_rgba(10,10,10,0.26),inset_0_1px_0_rgba(255,255,255,0.2)]'
                : 'bg-[#F8F9FA] border-[#E4E4E7] text-zinc-600 hover:text-[#0A0A0A] hover:bg-white shadow-[0_1px_3px_rgba(10,10,10,0.06)]'
            }`}
          >
            Xe cá nhân
          </button>
          <button
            type="button"
            onClick={() => handleTabChange('service')}
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 border ${
              activeTab === 'service'
                ? 'bg-[#0A0A0A] border-[#0A0A0A] text-white shadow-[0_4px_14px_rgba(10,10,10,0.26),inset_0_1px_0_rgba(255,255,255,0.2)]'
                : 'bg-[#F8F9FA] border-[#E4E4E7] text-zinc-600 hover:text-[#0A0A0A] hover:bg-white shadow-[0_1px_3px_rgba(10,10,10,0.06)]'
            }`}
          >
            Xe dịch vụ
          </button>
        </div>

        {/* Hàng 2: Thanh tên mẫu xe cố định chiều cao, dùng transform: scale() chống giật layout */}
        <div className="h-16 min-h-[64px] flex items-center justify-center gap-4 md:gap-9 overflow-x-auto px-4 mb-5">
          {visibleTabs.map(({ car, idx, isCenter }) => (
            <button
              key={`${car.slug}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative shrink-0 whitespace-nowrap px-3 py-2 text-sm md:text-base font-semibold origin-center transition-[transform,color] duration-300 ease-out will-change-transform ${
                isCenter
                  ? 'scale-[1.16] text-[#0A0A0A]'
                  : 'scale-95 text-zinc-400 hover:text-zinc-700'
              }`}
            >
              <span>{car.name}</span>
              <span
                aria-hidden="true"
                className={`block h-[2px] mt-1.5 rounded-full bg-[#0A0A0A] transition-all duration-300 ${
                  isCenter ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                }`}
              />
            </button>
          ))}
        </div>

        {/* Hàng 3: Hình ảnh xe ở giữa + 2 nút mũi tên < > */}
        <div className="relative flex items-center justify-center my-4 md:my-7">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Mẫu xe trước"
            className="z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white border border-[#E4E4E7] shadow-[0_4px_12px_rgba(10,10,10,0.08),inset_0_1px_0_#ffffff] flex items-center justify-center text-[#18181B] hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white hover:-translate-y-0.5 transition-all duration-200 text-lg font-bold shrink-0"
          >
            &lt;
          </button>

          <div className="w-full max-w-3xl px-3 md:px-8">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#F8F9FA] border border-[#E4E4E7] shadow-[0_18px_40px_-12px_rgba(10,10,10,0.16),inset_0_1px_0_rgba(255,255,255,0.9)] flex items-center justify-center">
              <img
                key={activeCar.slug}
                src={optimizeCloudinaryUrl(activeCar.thumbnail, 1200)}
                alt={activeCar.name}
                className="w-full h-full object-cover transition-opacity duration-300"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Mẫu xe tiếp theo"
            className="z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white border border-[#E4E4E7] shadow-[0_4px_12px_rgba(10,10,10,0.08),inset_0_1px_0_#ffffff] flex items-center justify-center text-[#18181B] hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white hover:-translate-y-0.5 transition-all duration-200 text-lg font-bold shrink-0"
          >
            &gt;
          </button>
        </div>

        {/* Hàng 4 (Thanh chân): 3 cột thông số bên trái + badge giá & nút Xem chi tiết bên phải */}
        <div className="mt-8 pt-6 border-t border-[#E4E4E7] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="grid grid-cols-3 gap-4 md:gap-8 min-h-[56px]">
            <div className="min-w-0">
              <div className="text-xs md:text-sm text-zinc-500 mb-1">Dòng xe</div>
              <div className="text-sm md:text-lg font-bold text-[#0A0A0A] truncate">
                {activeCar.category}
              </div>
            </div>
            <div className="min-w-0">
              <div className="text-xs md:text-sm text-zinc-500 mb-1">Số chỗ ngồi</div>
              <div className="text-sm md:text-lg font-bold text-[#0A0A0A] truncate">
                {activeCar.specs.seats} chỗ
              </div>
            </div>
            <div className="min-w-0">
              <div className="text-xs md:text-sm text-zinc-500 mb-1">Quãng đường lên tới</div>
              <div className="text-sm md:text-lg font-bold text-[#0A0A0A] truncate">
                {activeCar.range || 'Đang cập nhật'}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 md:gap-4 lg:justify-end">
            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#F8F9FA] border border-[#E4E4E7] text-[#0A0A0A] text-sm font-semibold shadow-[0_2px_6px_rgba(10,10,10,0.05),inset_0_1px_0_#ffffff]">
              <span className="w-2 h-2 rounded-full bg-[#0A0A0A]" aria-hidden="true" />
              <span>Giá niêm yết {formatVND(activeCar.price)}</span>
            </div>

            <Link href={`/mau-xe/${activeCar.slug}`} className="btn-primary px-6 py-2.5 text-sm">
              Xem chi tiết
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
