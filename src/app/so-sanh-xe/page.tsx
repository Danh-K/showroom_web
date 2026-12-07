import type { Metadata } from 'next';
import CompareCarsClient from '@/components/CompareCarsClient';
import { getCars } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'So Sánh Thông Số Xe | VinFast OTC Hóc Môn',
  description:
    'Đối chiếu giá bán, động cơ, công suất, quãng đường và các thông số có dữ liệu của 2-3 mẫu xe.',
};

export default async function SoSanhXePage() {
  const cars = await getCars();

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 space-y-8">
      <header className="space-y-2">
        <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">
          Đối chiếu thông số kỹ thuật
        </span>
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#0A0A0A] tracking-tight">
          So Sánh Mẫu Xe
        </h1>
        <p className="text-zinc-600 text-sm md:text-base">
          Chọn từ 2 đến 3 mẫu xe để đối chiếu trực tiếp từng thông số vận hành, kích thước và giá niêm yết.
        </p>
      </header>
      <CompareCarsClient cars={cars} />
    </div>
  );
}
