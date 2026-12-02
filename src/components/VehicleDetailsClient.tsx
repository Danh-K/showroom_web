'use client';

import Link from 'next/link';
import { useState } from 'react';
import { estimateRollingPrice, formatVND, optimizeCloudinaryUrl } from '@/lib/format';
import type { Car } from '@/types';

interface VehicleDetailsClientProps {
  car: Car;
}

export default function VehicleDetailsClient({ car }: VehicleDetailsClientProps) {
  const images = (car.gallery && car.gallery.length > 0 ? car.gallery : [car.thumbnail]).map(
    (img) => optimizeCloudinaryUrl(img, 1200)
  );
  const [activeIndex, setActiveIndex] = useState(0);
  const [region, setRegion] = useState<'hcm-hn' | 'province'>('hcm-hn');

  const rolling = estimateRollingPrice(car.price, region);

  const specRows = [
    { label: 'Phân khúc', value: car.category },
    { label: 'Mục đích sử dụng', value: car.usageType === 'service' ? 'Xe dịch vụ' : 'Xe cá nhân' },
    { label: 'Quãng đường lên tới', value: car.range || 'Đang cập nhật' },
    { label: 'Động cơ', value: car.specs.engine },
    { label: 'Công suất', value: car.specs.power },
    { label: 'Hộp số', value: car.specs.transmission },
    { label: 'Kích thước (DxRxC)', value: car.specs.dimensions },
    { label: 'Tiêu hao nhiên liệu', value: car.specs.fuelConsumption },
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
            </div>
          </div>
          <div className="vehicle-price">
            <span className="price-label">Giá niêm yết</span>
            <span className="price-value text-[#0A0A0A]">{formatVND(car.price)}</span>
          </div>
        </div>

        <div className="vehicle-content">
          <div className="vehicle-gallery">
            <div className="main-image">
              <img src={images[activeIndex]} alt={car.name} />
            </div>
            {images.length > 1 && (
              <div className="image-thumbnails flex gap-2 overflow-x-auto mt-3">
                {images.map((img, idx) => (
                  <button
                    type="button"
                    key={`${img}-${idx}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-lg overflow-hidden border-2 shrink-0 transition ${
                      activeIndex === idx
                        ? 'border-[#0A0A0A] shadow-sm'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${car.name} ${idx + 1}`} className="w-20 h-14 object-cover" />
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

            <div className="info-section">
              <h3>Cam kết tại Dream Vehicle</h3>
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
