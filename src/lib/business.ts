const showroomAddress =
  '518-518A Đặng Thúc Vịnh, Xã Đông Thạnh (Hóc Môn), TP. Hồ Chí Minh';

export const BUSINESS_INFO = {
  brandName: 'VinFast OTC Hóc Môn',
  showroomDescription: 'Showroom VinFast OTC Hóc Môn',
  showroomName: 'Showroom & Xưởng Dịch Vụ VinFast OTC Hóc Môn',
  showroomAddress,
  legalAddress: '518 Đường Đặng Thúc Vịnh, Xã Đông Thạnh, Thành phố Hồ Chí Minh, Việt Nam',
  hotline: '0823 758 768',
  hotlineTel: 'tel:0823758768',
  salesPhone: '0984.698.651',
  salesPhoneTel: 'tel:0984698651',
  email: 'info@vinfasthocmon.com',
  workingHours: '08:00 - 19:00 (Thứ 2 - Chủ Nhật)',
  zaloUrl: 'https://zalo.me/0984698651',
  mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(showroomAddress)}&output=embed`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(showroomAddress)}`,
  legalEntity: 'Công ty TNHH Ô Tô Củ Chi',
  taxCode: '0319491401',
  legalRepresentative: 'Ông Nguyễn Văn Quốc – Giám đốc',
  businessRegistration:
    'Giấy chứng nhận đăng ký doanh nghiệp số 0319491401 do Phòng Đăng ký kinh doanh – Sở Tài chính TP. Hồ Chí Minh cấp lần đầu ngày 08/04/2026, đăng ký thay đổi lần thứ 1 ngày 29/10/2026.',
} as const;
