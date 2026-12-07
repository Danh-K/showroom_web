'use client';

import Link from 'next/link';
import { Fragment, useState } from 'react';
import { formatVND, optimizeCloudinaryUrl } from '@/lib/format';
import type { Car } from '@/types';

interface CompareCarsClientProps {
  cars: Car[];
}

interface SpecRow {
  label: string;
  render: (car: Car) => string | undefined;
}

interface SpecGroup {
  groupTitle: string;
  rows: SpecRow[];
}

const SPEC_GROUPS: SpecGroup[] = [
  {
    groupTitle: 'Thông tin chung',
    rows: [
      { label: 'Phân khúc', render: (c) => c.category },
      {
        label: 'Phân loại sử dụng',
        render: (c) => (c.usageType === 'service' ? 'Xe dịch vụ' : 'Xe cá nhân'),
      },
      { label: 'Giá niêm yết', render: (c) => formatVND(c.price) },
    ],
  },
  {
    groupTitle: 'Động cơ & Vận hành',
    rows: [
      { label: 'Động cơ', render: (c) => availableValue(c.specs.engine) },
      { label: 'Hộp số', render: (c) => getSourceSpecification(c, 'hộp số') },
      { label: 'Công suất cực đại', render: (c) => availableValue(c.specs.power) },
      { label: 'Quãng đường lên tới', render: (c) => availableValue(c.range) },
    ],
  },
  {
    groupTitle: 'Kích thước & Không gian',
    rows: [
      { label: 'Kích thước (DxRxC)', render: (c) => availableValue(c.specs.dimensions) },
      { label: 'Số chỗ ngồi', render: (c) => `${c.specs.seats} chỗ` },
    ],
  },
];

function availableValue(value: string | null | undefined): string | undefined {
  const normalized = value?.trim().toLocaleLowerCase();
  if (
    !normalized ||
    normalized.startsWith('đang cập nhật') ||
    normalized.startsWith('chưa có dữ liệu') ||
    normalized === '—' ||
    normalized === '-'
  ) {
    return undefined;
  }
  return value ?? undefined;
}

function getSourceSpecification(car: Car, name: string): string | undefined {
  const specification = Object.entries(car.vehicleData?.specifications || {}).find(
    ([label]) => label.toLocaleLowerCase().includes(name.toLocaleLowerCase())
  );
  if (!specification) return undefined;

  const values = Array.from(
    new Set(
      Object.values(specification[1])
        .map((value) => availableValue(value))
        .filter((value): value is string => Boolean(value))
    )
  );
  return values.length > 0 ? values.join(' / ') : undefined;
}

export default function CompareCarsClient({ cars }: CompareCarsClientProps) {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>(() => [
    cars[0]?.slug || '',
    cars[1]?.slug || '',
    cars[2]?.slug || '',
  ]);

  const slotCars: (Car | null)[] = [0, 1, 2].map(
    (slot) => cars.find((c) => c.slug === selectedSlugs[slot]) || null
  );
  const selectedCount = slotCars.filter(Boolean).length;

  const updateSlot = (slotIndex: number, slug: string) => {
    setSelectedSlugs((prev) => {
      const next = [...prev];
      next[slotIndex] = slug;
      return next;
    });
  };

  return (
    <div className="space-y-6">
      {/* Khung đồng bộ tuyệt đối 4 cột (1 cột tiêu chí + 3 cột mẫu xe) bằng table-layout: fixed */}
      <div className="overflow-x-auto bg-white rounded-2xl border border-[#E4E4E7] shadow-[0_14px_34px_-10px_rgba(10,10,10,0.12),inset_0_1px_0_#ffffff]">
        <table className="w-full table-fixed text-left border-collapse min-w-[920px]">
          <colgroup>
            <col className="w-[230px]" />
            <col />
            <col />
            <col />
          </colgroup>

          <thead>
            {/* Hàng 1: Bộ lọc chọn xe căn thẳng hàng 1:1 với từng cột xe bên dưới */}
            <tr className="bg-[#F8F9FA] border-b border-[#E4E4E7]">
              <th className="px-6 py-5 align-middle">
                <div className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                  Bộ lọc đối chiếu
                </div>
                <div className="text-base font-extrabold text-[#0A0A0A] mt-1">
                  Chọn tối đa 3 mẫu xe
                </div>
              </th>
              {[0, 1, 2].map((slot) => (
                <th
                  key={`filter-slot-${slot}`}
                  className="px-6 py-5 align-middle border-l border-[#E4E4E7]"
                >
                  <label
                    htmlFor={`compare-slot-${slot}`}
                    className="block text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-2"
                  >
                    Mẫu xe {slot + 1}
                  </label>
                  <select
                    id={`compare-slot-${slot}`}
                    value={selectedSlugs[slot] || ''}
                    onChange={(e) => updateSlot(slot, e.target.value)}
                    className="input-3d w-full px-3.5 py-2.5 text-sm font-semibold"
                  >
                    <option value="">-- Bỏ trống --</option>
                    {cars.map((car) => (
                      <option key={car.slug} value={car.slug}>
                        {car.name} ({formatVND(car.price)})
                      </option>
                    ))}
                  </select>
                </th>
              ))}
            </tr>

            {/* Hàng 2: Thẻ thông tin tổng quan từng xe thẳng hàng tuyệt đối */}
            <tr className="bg-white border-b border-[#E4E4E7]">
              <th className="px-6 py-6 align-bottom">
                <span className="text-sm font-bold text-[#0A0A0A]">Hình ảnh &amp; Giá niêm yết</span>
              </th>
              {slotCars.map((car, slot) => (
                <th
                  key={`car-head-${slot}`}
                  className="px-6 py-6 align-top border-l border-[#E4E4E7]"
                >
                  {car ? (
                    <Link href={`/mau-xe/${car.slug}`} className="block group">
                      <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F8F9FA] border border-[#E4E4E7] shadow-[0_6px_16px_-6px_rgba(10,10,10,0.12)] mb-3.5">
                        <img
                          src={optimizeCloudinaryUrl(car.thumbnail, 600)}
                          alt={car.name}
                          className="w-full h-full object-contain p-2"
                        />
                      </div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] text-[11px] font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                        {car.category}
                      </span>
                      <div className="text-base font-extrabold text-[#0A0A0A] group-hover:underline underline-offset-4 leading-snug">
                        {car.name}
                      </div>
                      <div className="text-sm font-bold text-[#18181B] mt-1">
                        {formatVND(car.price)}
                      </div>
                    </Link>
                  ) : (
                    <div className="aspect-[16/10] w-full rounded-xl border-2 border-dashed border-[#D4D4D8] bg-[#F8F9FA] flex flex-col items-center justify-center text-center p-4">
                      <span className="text-sm font-semibold text-zinc-500">Chưa chọn mẫu xe</span>
                      <span className="text-xs text-zinc-400 mt-1">
                        Chọn ở bộ lọc phía trên
                      </span>
                    </div>
                  )}
                </th>
              ))}
            </tr>
          </thead>

          {selectedCount >= 2 && (
            <tbody>
              {SPEC_GROUPS.map((group) => (
                <Fragment key={group.groupTitle}>
                  {/* Tiêu đề nhóm tiêu chí tạo khoảng thở rõ ràng */}
                  <tr className="bg-[#F4F4F5] border-y border-[#E4E4E7]">
                    <td
                      colSpan={4}
                      className="px-6 py-3.5 text-xs font-extrabold uppercase tracking-widest text-[#18181B]"
                    >
                      {group.groupTitle}
                    </td>
                  </tr>

                  {group.rows.map((row, rowIdx) => (
                    <tr
                      key={row.label}
                      className={`border-b border-[#E4E4E7] last:border-b-0 transition-colors hover:bg-zinc-100/70 ${
                        rowIdx % 2 === 0 ? 'bg-white' : 'bg-[#F8F9FA]'
                      }`}
                    >
                      <td className="px-6 py-4 text-sm font-semibold text-zinc-600 align-middle">
                        {row.label}
                      </td>
                      {slotCars.map((car, slot) => {
                        const value = car ? row.render(car) : undefined;
                        return (
                          <td
                            key={`cell-${slot}-${row.label}`}
                            className="px-6 py-4 text-sm font-medium text-[#0A0A0A] border-l border-[#E4E4E7] align-middle leading-relaxed"
                          >
                            {!car ? (
                              <span className="select-none text-zinc-300">—</span>
                            ) : value !== undefined ? (
                              value
                            ) : (
                              <span
                                className="select-none text-zinc-400"
                                aria-disabled="true"
                                title="Thông số này chưa có dữ liệu để so sánh"
                              >
                                Chưa có dữ liệu
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          )}
        </table>
      </div>

      {selectedCount < 2 && (
        <div className="bg-white border border-[#D4D4D8] text-[#18181B] px-5 py-4 rounded-2xl text-sm font-medium shadow-[0_6px_18px_-6px_rgba(10,10,10,0.08)]">
          Vui lòng chọn ít nhất 2 mẫu xe ở các cột phía trên để hiển thị bảng đối chiếu thông số kỹ thuật chi tiết.
        </div>
      )}
    </div>
  );
}
