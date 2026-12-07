import type { Branch, Car, Post } from '@/types';
import { BUSINESS_INFO } from '@/lib/business';
import { vehicles } from '@/lib/vehicle-seed-data';

const CAR_CATEGORIES: readonly Car['category'][] = [
  'Sedan',
  'SUV',
  'Hatchback',
  'B\u00e1n t\u1ea3i',
  'Minicar',
  'A-SUV',
  'B-SUV',
  'C-SUV',
  'D-SUV',
  'E-SUV',
  'MPV',
  'B\u00e1n t\u1ea3i \u0111i\u1ec7n',
  'Xe d\u1ecbch v\u1ee5',
  'A-SUV d\u1ecbch v\u1ee5',
  'B-SUV d\u1ecbch v\u1ee5',
  'MPV d\u1ecbch v\u1ee5',
  'Minicar d\u1ecbch v\u1ee5',
  'Van ch\u1edf h\u00e0ng',
];

function getCarCategory(segment: string | null): Car['category'] {
  if (!segment || !CAR_CATEGORIES.some((category) => category === segment)) {
    throw new Error(`Invalid vehicle segment in seed data: ${segment || 'empty'}`);
  }
  return segment as Car['category'];
}

function getVehicleSpec(vehicle: (typeof vehicles)[number], label: string): string {
  const match = Object.entries(vehicle.specifications || {}).find(([name]) =>
    name.toLocaleLowerCase().includes(label.toLocaleLowerCase())
  );
  return match
    ? Object.values(match[1])[0] || '\u0110ang c\u1eadp nh\u1eadt'
    : '\u0110ang c\u1eadp nh\u1eadt';
}

const VEHICLE_SEED_CREATED_AT = new Date().toISOString();

export const SEED_CARS: Car[] = vehicles.map((vehicle, index) => {
  if (vehicle.priceFromVnd === null || vehicle.seatCount === null || !vehicle.imageUrl) {
    throw new Error(`Vehicle seed ${vehicle.slug} is missing price, seat count, or image.`);
  }

  return {
    _id: `car-${index + 1}`,
    name: vehicle.name,
    slug: vehicle.slug,
    category: getCarCategory(vehicle.segment),
    usageType: vehicle.segment?.toLocaleLowerCase().includes('d\u1ecbch v\u1ee5')
      ? 'service'
      : 'personal',
    range: vehicle.rangeLabel || '\u0110ang c\u1eadp nh\u1eadt',
    price: vehicle.priceFromVnd,
    thumbnail: vehicle.imageUrl,
    gallery: vehicle.gallery.length > 0
      ? vehicle.gallery.map((image) => image.url)
      : [vehicle.imageUrl],
    specs: {
      engine: getVehicleSpec(vehicle, '\u0111\u1ed9ng c\u01a1'),
      power: getVehicleSpec(vehicle, 'c\u00f4ng su\u1ea5t t\u1ed1i \u0111a'),
      dimensions: getVehicleSpec(vehicle, 'd\u00e0i x r\u1ed9ng x cao'),
      seats: vehicle.seatCount,
    },
    vehicleData: vehicle,
    isFeatured: false,
    createdAt: VEHICLE_SEED_CREATED_AT,
  };
});

export const SEED_POSTS: Post[] = [
  {
    _id: 'post-1',
    title: 'Kinh nghiệm tính giá lăn bánh ô tô mới chuẩn xác năm 2026',
    slug: 'kinh-nghiem-tinh-gia-lan-banh-o-to-2026',
    excerpt:
      'Tổng hợp đầy đủ lệ phí trước bạ, phí biển số tại Hà Nội/TP.HCM và các tỉnh để bạn dự trù ngân sách chính xác.',
    content: `## Các khoản thuế phí bắt buộc khi mua xe mới\n\nBên cạnh giá niêm yết tại showroom, người mua xe cần tính thêm:\n\n1. **Lệ phí trước bạ:** Từ 10% đến 12% tùy địa phương.\n2. **Phí cấp biển số:** 20.000.000 VNĐ tại Hà Nội và TP.HCM; 1.000.000 VNĐ tại các tỉnh thành khác.\n3. **Phí đăng kiểm & bảo trì đường bộ:** Khoảng 1.900.000 VNĐ/năm đầu.\n4. **Bảo hiểm trách nhiệm dân sự bắt buộc:** 480.700 VNĐ cho xe dưới 6 chỗ.\n\nBạn có thể sử dụng công cụ ước tính giá lăn bánh ngay trên từng trang chi tiết mẫu xe của VinFast OTC Hóc Môn.`,
    coverImage: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1000&fit=crop&auto=format&q=80',
    metaTitle: 'Cách tính giá lăn bánh ô tô mới chuẩn 2026 | VinFast OTC Hóc Môn',
    metaDescription:
      'Hướng dẫn chi tiết công thức tính giá lăn bánh ô tô tại TP.HCM, Hà Nội và các tỉnh thành mới nhất.',
    publishedAt: '2026-11-10T09:00:00Z',
  },
  {
    _id: 'post-2',
    title: 'Nên chọn Sedan hay SUV cho gia đình 5 người di chuyển phố & đường dài?',
    slug: 'nen-chon-sedan-hay-suv-cho-gia-dinh',
    excerpt:
      'Phân tích ưu nhược điểm về khoảng sáng gầm, độ êm ái, mức tiêu hao nhiên liệu và chi phí bảo dưỡng.',
    content: `## So sánh thực tế Sedan và SUV\n\n- **Sedan:** Trọng tâm thấp, ổn định ở tốc độ cao, tiết kiệm nhiên liệu và khoang hành lý tách biệt.\n- **SUV:** Gầm cao dễ leo lề và đi đường ngập nước, tầm quan sát thoáng và không gian trần xe rộng rãi.\n\nHãy đặt lịch lái thử cả hai phân khúc tại showroom VinFast OTC Hóc Môn để trực tiếp cảm nhận trước khi quyết định.`,
    coverImage: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1000&fit=crop&auto=format&q=80',
    metaTitle: 'Nên chọn Sedan hay SUV cho gia đình? | Cẩm nang VinFast OTC Hóc Môn',
    metaDescription:
      'So sánh chi tiết Sedan và SUV về vận hành, chi phí sử dụng và trải nghiệm thực tế cho gia đình Việt.',
    publishedAt: '2026-11-05T09:00:00Z',
  },
];

export const SEED_BRANCHES: Branch[] = [
  {
    _id: 'branch-1',
    name: 'Showroom & Xưởng Dịch Vụ VinFast OTC Hóc Môn',
    address: BUSINESS_INFO.showroomAddress,
    hotline: BUSINESS_INFO.salesPhone,
    workingHours: BUSINESS_INFO.workingHours,
    mapEmbedUrl: BUSINESS_INFO.mapEmbedUrl,
  },
];
