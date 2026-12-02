import Link from 'next/link';
import { formatVND, optimizeCloudinaryUrl } from '@/lib/format';
import type { Car } from '@/types';

interface VehicleCardProps {
  car: Car;
}

export default function VehicleCard({ car }: VehicleCardProps) {
  const imageUrl = optimizeCloudinaryUrl(car.thumbnail, 800);

  return (
    <article className="vehicle-card">
      <Link href={`/mau-xe/${car.slug}`} className="block overflow-hidden bg-[#F4F4F5]">
        <img src={imageUrl} alt={car.name} loading="lazy" />
      </Link>

      <div className="vehicle-info">
        <div className="vehicle-header">
          <h3>
            <Link href={`/mau-xe/${car.slug}`} className="hover:underline underline-offset-4">
              {car.name}
            </Link>
          </h3>
          <span className="vehicle-type">{car.category}</span>
        </div>

        <div className="vehicle-details">
          <div className="detail-item">
            <span className="detail-label">Giá niêm yết</span>
            <span className="detail-value text-[#0A0A0A]">{formatVND(car.price)}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Động cơ</span>
            <span className="detail-value truncate">{car.specs.engine}</span>
          </div>
        </div>

        <div className="card-actions">
          <Link href={`/mau-xe/${car.slug}`} className="view-details">
            Xem chi tiết
          </Link>
          <Link
            href={`/lai-thu?car=${encodeURIComponent(car.name)}`}
            className="inquiry-btn"
          >
            Lái thử
          </Link>
        </div>
      </div>
    </article>
  );
}
