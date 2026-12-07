'use client';

import Link from 'next/link';
import { useState } from 'react';
import { estimateRollingPrice, formatVND, optimizeCloudinaryUrl } from '@/lib/format';
import type { Car } from '@/types';

interface VehicleDetailsClientProps {
  car: Car;
}

export default function VehicleDetailsClient({ car }: VehicleDetailsClientProps) {
  const vehicleData = car.vehicleData;
  const sourceGallery =
    vehicleData?.gallery.length
      ? vehicleData.gallery
      : (car.gallery.length > 0 ? car.gallery : [car.thumbnail]).map((url) => ({
          url,
          alt: car.name,
        }));
  const colorRenders = (vehicleData?.colors || []).flatMap((color) =>
    Object.entries(color.imageByVariantCode).map(([variantCode, url]) => ({
      url,
      alt: `${car.name} màu ${color.name} - ${variantCode}`,
      variantCode,
      colorCode: color.code,
    }))
  );
  const gallery = [
    ...sourceGallery.map((image) => {
      const render = colorRenders.find((item) => item.url === image.url);
      return {
        ...image,
        variantCode: render?.variantCode,
        colorCode: render?.colorCode,
      };
    }),
    ...colorRenders.filter(
      (render) => !sourceGallery.some((image) => image.url === render.url)
    ),
  ];
  const images = gallery.map((image) => optimizeCloudinaryUrl(image.url, 1200));
  const variants = vehicleData?.variants || [];
  const colors = vehicleData?.colors || [];
  const technicalSpecifications = Object.entries(vehicleData?.specifications || {});
  const specificationVariants = Array.from(
    new Set(technicalSpecifications.flatMap(([, values]) => Object.keys(values)))
  );
  const findGalleryIndex = (variantName: string, colorCode: string): number | undefined => {
    const variant = variants.find((item) => item.name === variantName);
    const color = colors.find((item) => item.code === colorCode);
    const imageUrl = variant?.code ? color?.imageByVariantCode[variant.code] : undefined;
    if (!imageUrl) return undefined;
    const index = gallery.findIndex((image) => image.url === imageUrl);
    return index >= 0 ? index : undefined;
  };
  const [selectedVariantName, setSelectedVariantName] = useState(variants[0]?.name || '');
  const [selectedColorCode, setSelectedColorCode] = useState(colors[0]?.code || '');
  const [activeIndex, setActiveIndex] = useState(
    () => findGalleryIndex(variants[0]?.name || '', colors[0]?.code || '') ?? 0
  );
  const [region, setRegion] = useState<'hcm-hn' | 'province'>('hcm-hn');
  const selectedVariant = variants.find((variant) => variant.name === selectedVariantName);
  const selectedColor = colors.find((color) => color.code === selectedColorCode);
  const selectedPrice =
    (selectedVariant?.priceVnd ?? car.price) + (selectedColor?.extraPriceVnd || 0);

  const rolling = estimateRollingPrice(selectedPrice, region);

  const updateVariant = (variantName: string) => {
    setSelectedVariantName(variantName);
    const imageIndex = findGalleryIndex(variantName, selectedColorCode);
    if (imageIndex !== undefined) setActiveIndex(imageIndex);
  };

  const updateColor = (colorCode: string) => {
    setSelectedColorCode(colorCode);
    const imageIndex = findGalleryIndex(selectedVariantName, colorCode);
    if (imageIndex !== undefined) setActiveIndex(imageIndex);
  };

  const selectGalleryImage = (index: number) => {
    const image = gallery[index];
    if (image.variantCode) {
      const variant = variants.find((item) => item.code === image.variantCode);
      if (variant) setSelectedVariantName(variant.name);
    }
    if (image.colorCode) setSelectedColorCode(image.colorCode);
    setActiveIndex(index);
  };

  const specRows = [
    { label: 'Phân khúc', value: car.category },
    { label: 'Mục đích sử dụng', value: car.usageType === 'service' ? 'Xe dịch vụ' : 'Xe cá nhân' },
    { label: 'Quãng đường lên tới', value: car.range || 'Đang cập nhật' },
    { label: 'Động cơ', value: car.specs.engine },
    { label: 'Công suất', value: car.specs.power },
    { label: 'Kích thước (DxRxC)', value: car.specs.dimensions },
    { label: 'Số chỗ ngồi', value: `${car.specs.seats} chỗ` },
  ];

  return (
    <div className="vehicle-details-page">
      <div className="details-container">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Trang chủ</Link>
          <span>/</span>
          <Link href="/mau-xe">Mẫu xe</Link>
          <span>/</span>
          <span className="text-[#0A0A0A] font-semibold">{car.name}</span>
        </nav>

        <div className="vehicle-header">
          <div className="vehicle-title">
            <h1>{car.name}</h1>
            <div className="vehicle-meta">
              <span className="vehicle-type">{car.category}</span>
              <span className="vehicle-status">Sẵn xe giao ngay</span>
              {selectedVariant && <span>{selectedVariant.name}</span>}
              {selectedColor && <span>{selectedColor.name}</span>}
            </div>
          </div>
          <div className="vehicle-price">
            <span className="price-label">
              {selectedVariant ? 'Giá theo phiên bản và màu' : 'Giá niêm yết'}
            </span>
            <span className="price-value text-[#0A0A0A]">{formatVND(selectedPrice)}</span>
          </div>
        </div>

        <div className="vehicle-content">
          <div className="vehicle-gallery">
            <div className="main-image">
              <img src={images[activeIndex]} alt={gallery[activeIndex]?.alt || car.name} />
            </div>
            {images.length > 1 && (
              <div className="image-thumbnails flex gap-2 overflow-x-auto mt-3">
                {images.map((img, idx) => (
                  <button
                    type="button"
                    key={`${img}-${idx}`}
                    onClick={() => selectGalleryImage(idx)}
                    className={`rounded-lg overflow-hidden border-2 shrink-0 transition ${
                      activeIndex === idx
                        ? 'border-[#0A0A0A] shadow-sm'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={gallery[idx]?.alt || `${car.name} ${idx + 1}`}
                      className="w-20 aspect-[16/10] object-contain p-1 bg-[#F8F9FA]"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="mt-6 bg-[#F8F9FA] rounded-xl p-5 border border-[#E4E4E7] shadow-[inset_0_1px_2px_rgba(10,10,10,0.03)]">
              <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
                <h3 className="font-bold text-[#0A0A0A] text-base">Ước tính giá lăn bánh</h3>
                <select
                  value={region}
                  onChange={(e) => setRegion(e.target.value as 'hcm-hn' | 'province')}
                  className="input-3d px-3 py-1.5 text-sm bg-white"
                >
                  <option value="hcm-hn">TP.HCM / Hà Nội (12%)</option>
                  <option value="province">Tỉnh thành khác (10%)</option>
                </select>
              </div>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-zinc-600">Giá niêm yết</dt>
                  <dd className="font-semibold text-[#0A0A0A]">{formatVND(rolling.listedPrice)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-zinc-600">Lệ phí trước bạ</dt>
                  <dd className="font-semibold text-[#0A0A0A]">{formatVND(rolling.registrationFee)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-zinc-600">Phí cấp biển số</dt>
                  <dd className="font-semibold text-[#0A0A0A]">{formatVND(rolling.licensePlateFee)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-zinc-600">Đăng kiểm, phí đường bộ &amp; BH TNDS</dt>
                  <dd className="font-semibold text-[#0A0A0A]">
                    {formatVND(
                      rolling.inspectionFee + rolling.roadFee + rolling.civilInsurance
                    )}
                  </dd>
                </div>
                <div className="flex justify-between pt-3 border-t border-[#D4D4D8] text-base">
                  <dt className="font-bold text-[#0A0A0A]">Tổng dự kiến lăn bánh</dt>
                  <dd className="font-extrabold text-[#0A0A0A]">{formatVND(rolling.total)}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="vehicle-info">
            {variants.length > 0 && (
              <div className="info-section">
                <h3>Phiên bản và giá</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {variants.map((variant) => (
                    <button
                      type="button"
                      key={variant.code || variant.name}
                      onClick={() => updateVariant(variant.name)}
                      aria-pressed={selectedVariantName === variant.name}
                      className={`rounded-xl border p-4 text-left transition ${
                        selectedVariantName === variant.name
                          ? 'border-[#0A0A0A] bg-[#F8F9FA]'
                          : 'border-[#E4E4E7] bg-white hover:border-zinc-400'
                      }`}
                    >
                      <p className="font-bold text-[#0A0A0A]">{variant.name}</p>
                      <p className="mt-1 text-sm font-semibold">{formatVND(variant.priceVnd)}</p>
                      {variant.code && (
                        <p className="mt-1 text-xs text-zinc-600">Mã phiên bản: {variant.code}</p>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {colors.length > 0 && (
              <div className="info-section">
                <h3>Màu sắc</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {colors.map((color) => (
                    <button
                      type="button"
                      key={color.code}
                      onClick={() => updateColor(color.code)}
                      aria-pressed={selectedColorCode === color.code}
                      className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${
                        selectedColorCode === color.code
                          ? 'border-[#0A0A0A] bg-[#F8F9FA]'
                          : 'border-[#E4E4E7] bg-white hover:border-zinc-400'
                      }`}
                    >
                      <span
                        className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-zinc-300"
                        style={{ backgroundColor: color.hex || '#E4E4E7' }}
                        aria-label={color.name}
                      >
                        {color.roofHex && (
                          <span
                            className="absolute inset-x-0 top-0 h-2"
                            style={{ backgroundColor: color.roofHex }}
                          />
                        )}
                      </span>
                      <div>
                        <p className="text-sm font-semibold">{color.name}</p>
                        <p className="text-xs text-zinc-600">
                          {color.extraPriceVnd > 0
                            ? `Phụ phí ${formatVND(color.extraPriceVnd)}`
                            : 'Không phụ phí'}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {technicalSpecifications.length > 0 && (
              <div className="info-section">
                <h3>Thông số kỹ thuật theo phiên bản</h3>
                <div className="overflow-x-auto rounded-xl border border-[#E4E4E7]">
                  <table className="min-w-full text-left text-sm">
                    <thead className="bg-[#F8F9FA]">
                      <tr>
                        <th className="px-3 py-2 font-semibold">Thông số</th>
                        {specificationVariants.map((variant) => (
                          <th key={variant} className="px-3 py-2 font-semibold">
                            {variant}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {technicalSpecifications.map(([label, values]) => (
                        <tr key={label} className="border-t border-[#E4E4E7]">
                          <th className="px-3 py-2 font-medium">{label}</th>
                          {specificationVariants.map((variant) => (
                            <td key={variant} className="px-3 py-2">
                              {values[variant] || '—'}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div className="info-section">
              <h3>Thông số kỹ thuật</h3>
              <div className="specs-grid">
                {specRows.map((spec) => (
                  <div key={spec.label} className="spec-item">
                    <span className="spec-label">{spec.label}</span>
                    <span className="spec-value">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {car.description && (
              <div className="info-section">
                <h3>Giới thiệu mẫu xe</h3>
                <p className="vehicle-description">{car.description}</p>
              </div>
            )}

            {vehicleData?.dataNotes.length ? (
              <details className="info-section">
                <summary className="cursor-pointer font-bold">Ghi chú dữ liệu</summary>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-700">
                  {vehicleData.dataNotes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
                <a
                  href={vehicleData.detailUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block text-sm underline"
                >
                  Xem trang nguồn
                </a>
              </details>
            ) : null}

            <div className="info-section">
              <h3>Cam kết tại VinFast OTC Hóc Môn</h3>
              <ul className="features-list">
                <li>Xe chính hãng, bảo hành 5 năm</li>
                <li>Hỗ trợ trả góp tới 85% giá trị xe</li>
                <li>Thủ tục đăng ký, bấm biển trọn gói</li>
                <li>Giao xe tận nhà toàn quốc</li>
              </ul>
            </div>

            <div className="info-section flex flex-wrap gap-3">
              <Link
                href={`/lai-thu?car=${encodeURIComponent(car.name)}`}
                className="btn-primary flex-1"
              >
                Đặt lịch lái thử xe này
              </Link>
              <Link href="/so-sanh-xe" className="btn-secondary flex-1">
                So sánh với xe khác
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
