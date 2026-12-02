import type { Branch, Car, Post } from '@/types';

export const SEED_CARS: Car[] = [
  {
    _id: 'car-1',
    name: 'Toyota Camry 2.5Q',
    slug: 'toyota-camry-2-5q',
    category: 'Sedan',
    usageType: 'personal',
    range: '750 km (đầy bình)',
    price: 1220000000,
    thumbnail: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=1000&fit=crop&auto=format&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1617788138017-80ad40651399?w=1200&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&fit=crop&auto=format&q=80',
    ],
    specs: {
      engine: '2.5L Dynamic Force 4 xi-lanh',
      power: '207 HP',
      transmission: 'Tự động 8 cấp',
      dimensions: '4885 x 1840 x 1445 mm',
      fuelConsumption: '7.1L / 100km',
      seats: 5,
    },
    description:
      'Sedan hạng D sang trọng, vận hành êm ái cùng gói an toàn chủ động Toyota Safety Sense thế hệ mới.',
    isFeatured: true,
    createdAt: '2026-11-20T08:00:00Z',
  },
  {
    _id: 'car-2',
    name: 'Honda CR-V L AWD',
    slug: 'honda-cr-v-l-awd',
    category: 'SUV',
    usageType: 'personal',
    range: '780 km (đầy bình)',
    price: 1250000000,
    thumbnail: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1000&fit=crop&auto=format&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1200&fit=crop&auto=format&q=80',
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&fit=crop&auto=format&q=80',
    ],
    specs: {
      engine: '1.5L VTEC Turbo',
      power: '188 HP',
      transmission: 'Tự động vô cấp CVT',
      dimensions: '4691 x 1866 x 1691 mm',
      fuelConsumption: '7.3L / 100km',
      seats: 7,
    },
    description:
      'SUV 7 chỗ đa dụng cho gia đình, dẫn động bốn bánh toàn thời gian kết hợp Honda Sensing.',
    isFeatured: true,
    createdAt: '2026-11-19T08:00:00Z',
  },
  {
    _id: 'car-3',
    name: 'Mazda CX-5 2.0 Premium',
    slug: 'mazda-cx-5-2-0-premium',
    category: 'SUV',
    usageType: 'personal',
    range: '810 km (đầy bình)',
    price: 829000000,
    thumbnail: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1000&fit=crop&auto=format&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&fit=crop&auto=format&q=80',
    ],
    specs: {
      engine: '2.0L SkyActiv-G',
      power: '154 HP',
      transmission: 'Tự động 6 cấp',
      dimensions: '4590 x 1845 x 1680 mm',
      fuelConsumption: '6.8L / 100km',
      seats: 5,
    },
    description:
      'Thiết kế KODO tinh tế, khoang lái cao cấp cùng hệ thống âm thanh Bose 10 loa sống động.',
    isFeatured: true,
    createdAt: '2026-11-18T08:00:00Z',
  },
  {
    _id: 'car-4',
    name: 'Hyundai Accent 1.5 AT Đặc Biệt',
    slug: 'hyundai-accent-1-5-at-dac-biet',
    category: 'Sedan',
    usageType: 'service',
    range: '775 km (đầy bình)',
    price: 569000000,
    thumbnail: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1000&fit=crop&auto=format&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&fit=crop&auto=format&q=80',
    ],
    specs: {
      engine: '1.5L Smartstream G',
      power: '115 HP',
      transmission: 'Tự động iVT',
      dimensions: '4535 x 1765 x 1485 mm',
      fuelConsumption: '5.8L / 100km',
      seats: 5,
    },
    description:
      'Mẫu sedan hạng B tiết kiệm nhiên liệu hàng đầu, tối ưu chi phí vận hành dịch vụ và gia đình.',
    isFeatured: false,
    createdAt: '2026-11-17T08:00:00Z',
  },
  {
    _id: 'car-5',
    name: 'Suzuki Swift GLX',
    slug: 'suzuki-swift-glx',
    category: 'Hatchback',
    usageType: 'service',
    range: '740 km (đầy bình)',
    price: 559000000,
    thumbnail: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1000&fit=crop&auto=format&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1200&fit=crop&auto=format&q=80',
    ],
    specs: {
      engine: '1.2L K12M',
      power: '83 HP',
      transmission: 'Tự động CVT',
      dimensions: '3845 x 1735 x 1495 mm',
      fuelConsumption: '4.9L / 100km',
      seats: 5,
    },
    description:
      'Hatchback nhỏ gọn linh hoạt trong đô thị, bán kính vòng quay tối thiểu cực nhỏ và siêu tiết kiệm xăng.',
    isFeatured: false,
    createdAt: '2026-11-16T08:00:00Z',
  },
  {
    _id: 'car-6',
    name: 'Ford Ranger Wildtrak 2.0L Bi-Turbo',
    slug: 'ford-ranger-wildtrak-2-0l-bi-turbo',
    category: 'Bán tải',
    usageType: 'personal',
    range: '950 km (đầy bình)',
    price: 979000000,
    thumbnail: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1000&fit=crop&auto=format&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=1200&fit=crop&auto=format&q=80',
    ],
    specs: {
      engine: '2.0L Bi-Turbo Diesel',
      power: '210 HP',
      transmission: 'Tự động 10 cấp',
      dimensions: '5362 x 1918 x 1875 mm',
      fuelConsumption: '7.6L / 100km',
      seats: 5,
    },
    description:
      'Vua bán tải thế hệ mới với màn hình dọc 12 inch SYNC 4A, camera 360 và khả năng lội nước 800mm.',
    isFeatured: true,
    createdAt: '2026-11-15T08:00:00Z',
  },
  {
    _id: 'car-7',
    name: 'VinFast VF e34 Eco Dịch Vụ',
    slug: 'vinfast-vf-e34-eco-dich-vu',
    category: 'SUV',
    usageType: 'service',
    range: '318,6 km (NEDC)',
    price: 668000000,
    thumbnail: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1000&fit=crop&auto=format&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=1200&fit=crop&auto=format&q=80',
    ],
    specs: {
      engine: 'Động cơ điện 110 kW',
      power: '147 HP',
      transmission: '1 cấp tự động',
      dimensions: '4300 x 1768 x 1615 mm',
      fuelConsumption: '0L / 100km (Thuần điện)',
      seats: 5,
    },
    description:
      'SUV điện hạng C tối ưu cho kinh doanh vận tải xanh, chi phí năng lượng thấp và sạc nhanh 18 phút đạt 70% pin.',
    isFeatured: true,
    createdAt: '2026-11-14T08:00:00Z',
  },
];

export const SEED_POSTS: Post[] = [
  {
    _id: 'post-1',
    title: 'Kinh nghiệm tính giá lăn bánh ô tô mới chuẩn xác năm 2026',
    slug: 'kinh-nghiem-tinh-gia-lan-banh-o-to-2026',
    excerpt:
      'Tổng hợp đầy đủ lệ phí trước bạ, phí biển số tại Hà Nội/TP.HCM và các tỉnh để bạn dự trù ngân sách chính xác.',
    content: `## Các khoản thuế phí bắt buộc khi mua xe mới\n\nBên cạnh giá niêm yết tại showroom, người mua xe cần tính thêm:\n\n1. **Lệ phí trước bạ:** Từ 10% đến 12% tùy địa phương.\n2. **Phí cấp biển số:** 20.000.000 VNĐ tại Hà Nội và TP.HCM; 1.000.000 VNĐ tại các tỉnh thành khác.\n3. **Phí đăng kiểm & bảo trì đường bộ:** Khoảng 1.900.000 VNĐ/năm đầu.\n4. **Bảo hiểm trách nhiệm dân sự bắt buộc:** 480.700 VNĐ cho xe dưới 6 chỗ.\n\nBạn có thể sử dụng công cụ ước tính giá lăn bánh ngay trên từng trang chi tiết mẫu xe của Dream Vehicle.`,
    coverImage: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1000&fit=crop&auto=format&q=80',
    metaTitle: 'Cách tính giá lăn bánh ô tô mới chuẩn 2026 | Dream Vehicle',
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
    content: `## So sánh thực tế Sedan và SUV\n\n- **Sedan:** Trọng tâm thấp, ổn định ở tốc độ cao, tiết kiệm nhiên liệu và khoang hành lý tách biệt.\n- **SUV:** Gầm cao dễ leo lề và đi đường ngập nước, tầm quan sát thoáng và không gian trần xe rộng rãi.\n\nHãy đặt lịch lái thử cả hai phân khúc tại showroom Dream Vehicle để trực tiếp cảm nhận trước khi quyết định.`,
    coverImage: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1000&fit=crop&auto=format&q=80',
    metaTitle: 'Nên chọn Sedan hay SUV cho gia đình? | Cẩm nang Dream Vehicle',
    metaDescription:
      'So sánh chi tiết Sedan và SUV về vận hành, chi phí sử dụng và trải nghiệm thực tế cho gia đình Việt.',
    publishedAt: '2026-11-05T09:00:00Z',
  },
];

export const SEED_BRANCHES: Branch[] = [
  {
    _id: 'branch-1',
    name: 'Showroom & Xưởng Dịch Vụ Quận 7 (TP.HCM)',
    address: '128 Nguyễn Văn Linh, Phường Tân Thuận Tây, Quận 7, TP.HCM',
    hotline: '0901 234 567',
    workingHours: '08:00 - 19:00 (Thứ 2 - Chủ Nhật)',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3920.023524614862!2d106.7168964!3d10.7326689!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f84a83b1c0f%3A0x8c1e7e8f1c7a5f3b!2zUXXhuq1uIDcsIEjhu5MgQ2jDrSBNaW5o!5e0!3m2!1svi!2svn!4v1700000000000!5m2!1svi!2svn',
  },
  {
    _id: 'branch-2',
    name: 'Showroom & Xưởng Dịch Vụ Cầu Giấy (Hà Nội)',
    address: '68 Phạm Hùng, Phường Mỹ Đình 2, Nam Từ Liêm, Hà Nội',
    hotline: '0909 888 999',
    workingHours: '08:00 - 18:30 (Thứ 2 - Chủ Nhật)',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.096814183571!2d105.780108!3d21.028811!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135ab4cd0c66f05%3A0xea31563511af2e54!2zQ-G6p3UgR2nhuqV5LCBIw6AgTuG7mWk!5e0!3m2!1svi!2svn!4v1700000000000!5m2!1svi!2svn',
  },
];
