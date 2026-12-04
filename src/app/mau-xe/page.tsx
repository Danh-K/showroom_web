import type { Metadata } from 'next';
import VehicleListClient from '@/components/VehicleListClient';
import { getCars } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Danh Mục Mẫu Xe | VinFast OTC Hóc Môn',
  description: 'Khám phá toàn bộ các mẫu xe Sedan, SUV, Hatchback và Bán tải chính hãng với giá niêm yết mới nhất.',
};

export default async function MauXePage() {
  const cars = await getCars();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Danh Mục Mẫu Xe Chính Hãng</h1>
        <p className="text-gray-600 mt-1">
          Lọc theo phân khúc, ngân sách và xem chi tiết giá lăn bánh từng phiên bản.
        </p>
      </header>
      <VehicleListClient cars={cars} showHero={false} />
    </div>
  );
}
