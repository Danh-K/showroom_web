/**
 * Seed data VinFast - được tổng hợp từ dữ liệu crawl website VinFast Hóc Môn.
 *
 * Phạm vi dữ liệu hiện tại:
 * - 17 mẫu xe: lấy từ window.XE + các thẻ xe trên trang danh mục.
 * - VF 3: đã có dữ liệu chi tiết phiên bản, màu sắc, phụ phí màu, ảnh theo màu
 *   và thông số kỹ thuật từ trang chi tiết.
 * - 16 mẫu còn lại: mới có dữ liệu danh mục; chưa có thông số/màu/ảnh gallery chi tiết.
 *
 * Lưu ý:
 * - `null`, `[]` có nghĩa là chưa có dữ liệu được xác nhận, không phải xe không có thuộc tính đó.
 * - Giá là VND dạng số nguyên.
 * - `rangeLabel` được giữ nguyên như nội dung hiển thị trên thẻ xe để tránh làm mất
 *   ngữ cảnh như phiên bản áp dụng hoặc chuẩn NEDC/WLTP.
 * - VF 3 có chênh lệch tầm hoạt động: thẻ danh mục ghi 210 km, bảng thông số chi tiết ghi 215 km.
 *   Không tự ý hợp nhất hai giá trị này.
 *
 * Nguồn:
 * - https://vinfasthocmon.com/o-to-vinfast/
 * - Các URL chi tiết được lưu trong từng model.detailUrl
 * - VF 3: https://vinfasthocmon.com/xe/vf-3/
 */

export type VehicleVariant = {
  name: string;
  priceVnd: number;
  /** Mã phiên bản từ window.XE; null nếu nguồn không cung cấp. */
  code: string | null;
};

export type VehicleColor = {
  code: string;
  name: string;
  hex: string | null;
  roofHex: string | null;
  extraPriceVnd: number;
  /** URL ảnh render theo mã phiên bản. */
  imageByVariantCode: Record<string, string>;
};

export type VehicleImage = {
  url: string;
  alt: string;
  kind: "cover" | "variant-color-render" | "exterior" | "interior" | "gallery";
  source: string;
};

export type VehicleSpecifications = Record<
  string,
  Record<string, string>
> | null;

export type Vehicle = {
  slug: string;
  name: string;
  segment: string | null;
  seatCount: number | null;
  seatLabel: string | null;
  rangeLabel: string | null;
  priceFromVnd: number | null;
  /** std/contact theo cấu hình lanbanh trên nguồn. */
  registrationFeeProfile: "std" | "contact" | null;
  imageUrl: string | null;
  imageAlt: string | null;
  detailUrl: string;
  variants: VehicleVariant[];
  colors: VehicleColor[];
  /** Key là tên thông số; object con là giá trị theo tên phiên bản. */
  specifications: VehicleSpecifications;
  gallery: VehicleImage[];
  dataNotes: string[];
};

export const vehicles: Vehicle[] = [
  {
    "slug": "vf-3",
    "name": "VF 3",
    "segment": "Minicar",
    "seatCount": 4,
    "seatLabel": "4 chỗ",
    "rangeLabel": "210 km (NEDC)",
    "priceFromVnd": 285000000,
    "registrationFeeProfile": "std",
    "imageUrl": "https://static-cms-prod.vinfastauto.com/vinfast-vf3-mau-vang-home.webp",
    "imageAlt": "VinFast VF 3 – VinFast OTC Hóc Môn",
    "detailUrl": "https://vinfasthocmon.com/xe/vf-3/",
    "variants": [
      {
        "name": "VF 3 Eco",
        "priceVnd": 285000000,
        "code": "TI1CV"
      },
      {
        "name": "VF 3 Plus",
        "priceVnd": 296000000,
        "code": "TI1BV"
      }
    ],
    "colors": [
      {
        "code": "CE18",
        "name": "Trắng",
        "hex": "#ECECE8",
        "roofHex": null,
        "extraPriceVnd": 0,
        "imageByVariantCode": {
          "TI1CV": "https://shop.vinfastauto.com/on/demandware.static/-/Sites-vinfast_vn_master/default/images/VF3/TI1CV/CE18.png",
          "TI1BV": "https://shop.vinfastauto.com/on/demandware.static/-/Sites-vinfast_vn_master/default/images/VF3/TI1BV/CE18.png"
        }
      },
      {
        "code": "CE1V",
        "name": "Xám",
        "hex": "#5E6268",
        "roofHex": null,
        "extraPriceVnd": 0,
        "imageByVariantCode": {
          "TI1CV": "https://shop.vinfastauto.com/on/demandware.static/-/Sites-vinfast_vn_master/default/images/VF3/TI1CV/CE1V.png",
          "TI1BV": "https://shop.vinfastauto.com/on/demandware.static/-/Sites-vinfast_vn_master/default/images/VF3/TI1BV/CE1V.png"
        }
      },
      {
        "code": "CE2Q",
        "name": "Đỏ ruby",
        "hex": "#8C1D2C",
        "roofHex": null,
        "extraPriceVnd": 0,
        "imageByVariantCode": {
          "TI1CV": "https://shop.vinfastauto.com/on/demandware.static/-/Sites-vinfast_vn_master/default/images/VF3/TI1CV/CE2Q.png",
          "TI1BV": "https://shop.vinfastauto.com/on/demandware.static/-/Sites-vinfast_vn_master/default/images/VF3/TI1BV/CE2Q.png"
        }
      },
      {
        "code": "CE1W",
        "name": "Xanh bạc hà",
        "hex": "#A9D3C1",
        "roofHex": null,
        "extraPriceVnd": 8000000,
        "imageByVariantCode": {
          "TI1CV": "https://shop.vinfastauto.com/on/demandware.static/-/Sites-vinfast_vn_master/default/images/VF3/TI1CV/CE1W.png",
          "TI1BV": "https://shop.vinfastauto.com/on/demandware.static/-/Sites-vinfast_vn_master/default/images/VF3/TI1BV/CE1W.png"
        }
      },
      {
        "code": "181U",
        "name": "Vàng, nóc trắng",
        "hex": "#F2C230",
        "roofHex": "#ECECE8",
        "extraPriceVnd": 8000000,
        "imageByVariantCode": {
          "TI1CV": "https://shop.vinfastauto.com/on/demandware.static/-/Sites-vinfast_vn_master/default/images/VF3/TI1CV/181U.png",
          "TI1BV": "https://shop.vinfastauto.com/on/demandware.static/-/Sites-vinfast_vn_master/default/images/VF3/TI1BV/181U.png"
        }
      },
      {
        "code": "181Y",
        "name": "Xanh da trời, nóc trắng",
        "hex": "#8EC4E8",
        "roofHex": "#ECECE8",
        "extraPriceVnd": 8000000,
        "imageByVariantCode": {
          "TI1CV": "https://shop.vinfastauto.com/on/demandware.static/-/Sites-vinfast_vn_master/default/images/VF3/TI1CV/181Y.png",
          "TI1BV": "https://shop.vinfastauto.com/on/demandware.static/-/Sites-vinfast_vn_master/default/images/VF3/TI1BV/181Y.png"
        }
      },
      {
        "code": "1821",
        "name": "Hồng, nóc trắng",
        "hex": "#E7A2B4",
        "roofHex": "#ECECE8",
        "extraPriceVnd": 8000000,
        "imageByVariantCode": {
          "TI1CV": "https://shop.vinfastauto.com/on/demandware.static/-/Sites-vinfast_vn_master/default/images/VF3/TI1CV/1821.png",
          "TI1BV": "https://shop.vinfastauto.com/on/demandware.static/-/Sites-vinfast_vn_master/default/images/VF3/TI1BV/1821.png"
        }
      }
    ],
    "specifications": {
      "Dài x rộng x cao (mm)": {
        "VF 3 Eco": "3.190 x 1.679 x 1.652",
        "VF 3 Plus": "3.190 x 1.679 x 1.652"
      },
      "Chiều dài cơ sở (mm)": {
        "VF 3 Eco": "2.075",
        "VF 3 Plus": "2.075"
      },
      "Cỡ mâm": {
        "VF 3 Eco": "16 inch",
        "VF 3 Plus": "16 inch"
      },
      "Bán kính quay đầu tối thiểu": {
        "VF 3 Eco": "9 m",
        "VF 3 Plus": "9 m"
      },
      "Số chỗ ngồi": {
        "VF 3 Eco": "4",
        "VF 3 Plus": "4"
      },
      "Công suất tối đa": {
        "VF 3 Eco": "30 kW",
        "VF 3 Plus": "30 kW"
      },
      "Mô-men xoắn cực đại": {
        "VF 3 Eco": "110 Nm",
        "VF 3 Plus": "110 Nm"
      },
      "Dẫn động": {
        "VF 3 Eco": "Cầu sau",
        "VF 3 Plus": "Cầu sau"
      },
      "Dung lượng pin khả dụng": {
        "VF 3 Eco": "18,64 kWh",
        "VF 3 Plus": "18,64 kWh"
      },
      "Quãng đường (NEDC)": {
        "VF 3 Eco": "215 km/lần sạc",
        "VF 3 Plus": "215 km/lần sạc"
      },
      "Sạc nhanh 10–70%": {
        "VF 3 Eco": "36 phút",
        "VF 3 Plus": "36 phút"
      },
      "Công suất sạc nhanh DC tối đa": {
        "VF 3 Eco": "24 kW",
        "VF 3 Plus": "24 kW"
      },
      "Số túi khí": {
        "VF 3 Eco": "1",
        "VF 3 Plus": "1"
      },
      "Chống bó cứng phanh (ABS)": {
        "VF 3 Eco": "Có",
        "VF 3 Plus": "Có"
      },
      "Hỗ trợ khởi hành ngang dốc (HSA)": {
        "VF 3 Eco": "Có",
        "VF 3 Plus": "Có"
      },
      "Cảm biến sau hỗ trợ đỗ xe": {
        "VF 3 Eco": "Có",
        "VF 3 Plus": "Có"
      },
      "Màn hình giải trí cảm ứng": {
        "VF 3 Eco": "10 inch",
        "VF 3 Plus": "10 inch"
      },
      "Điều hòa": {
        "VF 3 Eco": "Chỉnh cơ, 1 vùng",
        "VF 3 Plus": "Chỉnh cơ, 1 vùng"
      }
    },
    "gallery": [
      {
        "url": "https://vinfasthocmon.com/images/xe/vf-3.webp",
        "alt": "VinFast VF 3 – VinFast OTC Hóc Môn",
        "kind": "cover",
        "source": "VF 3 detail page"
      },
      {
        "url": "https://shop.vinfastauto.com/on/demandware.static/-/Sites-vinfast_vn_master/default/images/VF3/TI1CV/CE18.png",
        "alt": "VinFast VF 3 màu Trắng, phiên bản Eco",
        "kind": "variant-color-render",
        "source": "VF 3 color selector"
      }
    ],
    "dataNotes": [
      "Đã thu thập dữ liệu chi tiết phiên bản, màu sắc, ảnh theo phiên bản/màu và bảng thông số từ trang VF 3.",
      "Thẻ xe ở trang danh mục ghi quãng đường 210 km (NEDC), trong khi bảng thông số kỹ thuật trên trang chi tiết ghi 215 km/lần sạc. Giữ nguyên cả hai nguồn; cần xác minh trước khi hiển thị như một giá trị duy nhất."
    ]
  },
  {
    "slug": "vf-2",
    "name": "VF 2",
    "segment": "Minicar",
    "seatCount": 4,
    "seatLabel": "4 chỗ",
    "rangeLabel": "210 km (NEDC)",
    "priceFromVnd": 188000000,
    "registrationFeeProfile": "std",
    "imageUrl": "https://static-cms-prod.vinfastauto.com/vinfast-vf2-mau-vang-home_0.webp",
    "imageAlt": "VinFast VF 2 – VinFast OTC Hóc Môn",
    "detailUrl": "https://vinfasthocmon.com/xe/vf-2/",
    "variants": [
      {
        "name": "VF 2",
        "priceVnd": 188000000,
        "code": "TH14V"
      }
    ],
    "colors": [],
    "specifications": null,
    "gallery": [],
    "dataNotes": [
      "Hiện mới có dữ liệu danh mục: phiên bản, giá, mã phiên bản (nếu website cung cấp), số chỗ, phân khúc, tầm hoạt động dạng nhãn và ảnh thẻ xe.",
      "Chưa crawl trang chi tiết của mẫu xe này; màu sắc, thông số kỹ thuật và thư viện ảnh chi tiết đang để trống, không tự suy đoán."
    ]
  },
  {
    "slug": "vf-5-moi",
    "name": "VF 5 Mới",
    "segment": "A-SUV",
    "seatCount": 5,
    "seatLabel": "5 chỗ",
    "rangeLabel": "370 km (NEDC, bản Premium)",
    "priceFromVnd": 460000000,
    "registrationFeeProfile": "std",
    "imageUrl": "https://static-cms-prod.vinfastauto.com/vinfast-vf5-moi-home.webp",
    "imageAlt": "VinFast VF 5 Mới – VinFast OTC Hóc Môn",
    "detailUrl": "https://vinfasthocmon.com/xe/vf-5-moi/",
    "variants": [
      {
        "name": "VF 5 Green",
        "priceVnd": 460000000,
        "code": "HA24V"
      },
      {
        "name": "VF 5 Premium",
        "priceVnd": 540000000,
        "code": "HA22V"
      }
    ],
    "colors": [],
    "specifications": null,
    "gallery": [],
    "dataNotes": [
      "Hiện mới có dữ liệu danh mục: phiên bản, giá, mã phiên bản (nếu website cung cấp), số chỗ, phân khúc, tầm hoạt động dạng nhãn và ảnh thẻ xe.",
      "Chưa crawl trang chi tiết của mẫu xe này; màu sắc, thông số kỹ thuật và thư viện ảnh chi tiết đang để trống, không tự suy đoán."
    ]
  },
  {
    "slug": "vf-6-moi",
    "name": "VF 6 Mới",
    "segment": "B-SUV",
    "seatCount": 5,
    "seatLabel": "5 chỗ",
    "rangeLabel": "510 km (NEDC, bản Comfort)",
    "priceFromVnd": 646000000,
    "registrationFeeProfile": "std",
    "imageUrl": "https://static-cms-prod.vinfastauto.com/vinfast-vf6-moi-home.webp",
    "imageAlt": "VinFast VF 6 Mới – VinFast OTC Hóc Môn",
    "detailUrl": "https://vinfasthocmon.com/xe/vf-6-moi/",
    "variants": [
      {
        "name": "VF 6 Comfort",
        "priceVnd": 646000000,
        "code": "HB21V"
      },
      {
        "name": "VF 6 Premium",
        "priceVnd": 715000000,
        "code": "HB23V"
      }
    ],
    "colors": [],
    "specifications": null,
    "gallery": [],
    "dataNotes": [
      "Hiện mới có dữ liệu danh mục: phiên bản, giá, mã phiên bản (nếu website cung cấp), số chỗ, phân khúc, tầm hoạt động dạng nhãn và ảnh thẻ xe.",
      "Chưa crawl trang chi tiết của mẫu xe này; màu sắc, thông số kỹ thuật và thư viện ảnh chi tiết đang để trống, không tự suy đoán."
    ]
  },
  {
    "slug": "vf-5",
    "name": "VF 5",
    "segment": "A-SUV",
    "seatCount": 5,
    "seatLabel": "5 chỗ",
    "rangeLabel": "326,4 km (NEDC)",
    "priceFromVnd": 496000000,
    "registrationFeeProfile": "std",
    "imageUrl": "https://static-cms-prod.vinfastauto.com/vinfast-vf5-mau-bac-home.webp",
    "imageAlt": "VinFast VF 5 – VinFast OTC Hóc Môn",
    "detailUrl": "https://vinfasthocmon.com/xe/vf-5/",
    "variants": [
      {
        "name": "VF 5 Plus",
        "priceVnd": 496000000,
        "code": "GA12V"
      }
    ],
    "colors": [],
    "specifications": null,
    "gallery": [],
    "dataNotes": [
      "Hiện mới có dữ liệu danh mục: phiên bản, giá, mã phiên bản (nếu website cung cấp), số chỗ, phân khúc, tầm hoạt động dạng nhãn và ảnh thẻ xe.",
      "Chưa crawl trang chi tiết của mẫu xe này; màu sắc, thông số kỹ thuật và thư viện ảnh chi tiết đang để trống, không tự suy đoán."
    ]
  },
  {
    "slug": "vf-6",
    "name": "VF 6",
    "segment": "B-SUV",
    "seatCount": 5,
    "seatLabel": "5 chỗ",
    "rangeLabel": "485 km (NEDC)",
    "priceFromVnd": 646000000,
    "registrationFeeProfile": "std",
    "imageUrl": "https://static-cms-prod.vinfastauto.com/vinfast-vf6-eco-mau-do-home.webp",
    "imageAlt": "VinFast VF 6 – VinFast OTC Hóc Môn",
    "detailUrl": "https://vinfasthocmon.com/xe/vf-6/",
    "variants": [
      {
        "name": "VF 6 Eco",
        "priceVnd": 646000000,
        "code": "JB10V"
      },
      {
        "name": "VF 6 Plus",
        "priceVnd": 699000000,
        "code": "JB12V"
      }
    ],
    "colors": [],
    "specifications": null,
    "gallery": [],
    "dataNotes": [
      "Hiện mới có dữ liệu danh mục: phiên bản, giá, mã phiên bản (nếu website cung cấp), số chỗ, phân khúc, tầm hoạt động dạng nhãn và ảnh thẻ xe.",
      "Chưa crawl trang chi tiết của mẫu xe này; màu sắc, thông số kỹ thuật và thư viện ảnh chi tiết đang để trống, không tự suy đoán."
    ]
  },
  {
    "slug": "vf-7",
    "name": "VF 7",
    "segment": "C-SUV",
    "seatCount": 5,
    "seatLabel": "5 chỗ",
    "rangeLabel": "500,5 km (NEDC)",
    "priceFromVnd": 740000000,
    "registrationFeeProfile": "std",
    "imageUrl": "https://static-cms-prod.vinfastauto.com/vinfast-vf7-mau-den-home.webp",
    "imageAlt": "VinFast VF 7 – VinFast OTC Hóc Môn",
    "detailUrl": "https://vinfasthocmon.com/xe/vf-7/",
    "variants": [
      {
        "name": "VF 7 Eco",
        "priceVnd": 740000000,
        "code": "GC15V"
      },
      {
        "name": "VF 7 Plus",
        "priceVnd": 830000000,
        "code": "GC12V"
      },
      {
        "name": "VF 7 Plus Catl",
        "priceVnd": 920000000,
        "code": null
      }
    ],
    "colors": [],
    "specifications": null,
    "gallery": [],
    "dataNotes": [
      "Hiện mới có dữ liệu danh mục: phiên bản, giá, mã phiên bản (nếu website cung cấp), số chỗ, phân khúc, tầm hoạt động dạng nhãn và ảnh thẻ xe.",
      "Chưa crawl trang chi tiết của mẫu xe này; màu sắc, thông số kỹ thuật và thư viện ảnh chi tiết đang để trống, không tự suy đoán."
    ]
  },
  {
    "slug": "vf-mpv-7",
    "name": "VF MPV 7",
    "segment": "MPV",
    "seatCount": 7,
    "seatLabel": "7 chỗ",
    "rangeLabel": "450 km (NEDC)",
    "priceFromVnd": 750000000,
    "registrationFeeProfile": "std",
    "imageUrl": "https://static-cms-prod.vinfastauto.com/vinfast-vf-mpv7-mau-nau-home.webp",
    "imageAlt": "VinFast VF MPV 7 – VinFast OTC Hóc Môn",
    "detailUrl": "https://vinfasthocmon.com/xe/vf-mpv-7/",
    "variants": [
      {
        "name": "VF MPV 7",
        "priceVnd": 750000000,
        "code": "SL1WV"
      }
    ],
    "colors": [],
    "specifications": null,
    "gallery": [],
    "dataNotes": [
      "Hiện mới có dữ liệu danh mục: phiên bản, giá, mã phiên bản (nếu website cung cấp), số chỗ, phân khúc, tầm hoạt động dạng nhãn và ảnh thẻ xe.",
      "Chưa crawl trang chi tiết của mẫu xe này; màu sắc, thông số kỹ thuật và thư viện ảnh chi tiết đang để trống, không tự suy đoán."
    ]
  },
  {
    "slug": "vf-8",
    "name": "VF 8",
    "segment": "D-SUV",
    "seatCount": 5,
    "seatLabel": "5 chỗ",
    "rangeLabel": "635 km (NEDC)",
    "priceFromVnd": 898000000,
    "registrationFeeProfile": "std",
    "imageUrl": "https://static-cms-prod.vinfastauto.com/vinfast-vf8-mau-xanh-home.webp",
    "imageAlt": "VinFast VF 8 – VinFast OTC Hóc Môn",
    "detailUrl": "https://vinfasthocmon.com/xe/vf-8/",
    "variants": [
      {
        "name": "VF 8 Eco",
        "priceVnd": 898000000,
        "code": "ND31V"
      },
      {
        "name": "VF 8 Plus",
        "priceVnd": 1079000000,
        "code": "ND32V"
      }
    ],
    "colors": [],
    "specifications": null,
    "gallery": [],
    "dataNotes": [
      "Hiện mới có dữ liệu danh mục: phiên bản, giá, mã phiên bản (nếu website cung cấp), số chỗ, phân khúc, tầm hoạt động dạng nhãn và ảnh thẻ xe.",
      "Chưa crawl trang chi tiết của mẫu xe này; màu sắc, thông số kỹ thuật và thư viện ảnh chi tiết đang để trống, không tự suy đoán."
    ]
  },
  {
    "slug": "vf-8-the-he-moi",
    "name": "VF 8 Thế hệ mới",
    "segment": "D-SUV",
    "seatCount": 5,
    "seatLabel": "5 chỗ",
    "rangeLabel": "480 km (NEDC)",
    "priceFromVnd": 899000000,
    "registrationFeeProfile": "std",
    "imageUrl": "https://static-cms-prod.vinfastauto.com/vinfast-vf8-all-new-mau-do-home.webp",
    "imageAlt": "VinFast VF 8 Thế hệ mới – VinFast OTC Hóc Môn",
    "detailUrl": "https://vinfasthocmon.com/xe/vf-8-the-he-moi/",
    "variants": [
      {
        "name": "VF 8 Thế hệ mới",
        "priceVnd": 899000000,
        "code": "HC11V"
      }
    ],
    "colors": [],
    "specifications": null,
    "gallery": [],
    "dataNotes": [
      "Hiện mới có dữ liệu danh mục: phiên bản, giá, mã phiên bản (nếu website cung cấp), số chỗ, phân khúc, tầm hoạt động dạng nhãn và ảnh thẻ xe.",
      "Chưa crawl trang chi tiết của mẫu xe này; màu sắc, thông số kỹ thuật và thư viện ảnh chi tiết đang để trống, không tự suy đoán."
    ]
  },
  {
    "slug": "vf-9",
    "name": "VF 9",
    "segment": "E-SUV",
    "seatCount": 7,
    "seatLabel": "6–7 chỗ",
    "rangeLabel": "626 km (WLTP)",
    "priceFromVnd": 1348000000,
    "registrationFeeProfile": "std",
    "imageUrl": "https://static-cms-prod.vinfastauto.com/vinfast-vf9-mau-xam-home.webp",
    "imageAlt": "VinFast VF 9 – VinFast OTC Hóc Môn",
    "detailUrl": "https://vinfasthocmon.com/xe/vf-9/",
    "variants": [
      {
        "name": "VF 9 Eco",
        "priceVnd": 1348000000,
        "code": "NE3LV"
      },
      {
        "name": "VF 9 Plus 7 chỗ, trần kính toàn cảnh",
        "priceVnd": 1529000000,
        "code": "NE3MV"
      },
      {
        "name": "VF 9 Plus ghế cơ trưởng, trần kính toàn cảnh",
        "priceVnd": 1561000000,
        "code": "NE3NV"
      }
    ],
    "colors": [],
    "specifications": null,
    "gallery": [],
    "dataNotes": [
      "Hiện mới có dữ liệu danh mục: phiên bản, giá, mã phiên bản (nếu website cung cấp), số chỗ, phân khúc, tầm hoạt động dạng nhãn và ảnh thẻ xe.",
      "Chưa crawl trang chi tiết của mẫu xe này; màu sắc, thông số kỹ thuật và thư viện ảnh chi tiết đang để trống, không tự suy đoán."
    ]
  },
  {
    "slug": "vf-wild",
    "name": "VF Wild",
    "segment": "Bán tải điện",
    "seatCount": 5,
    "seatLabel": "5 chỗ",
    "rangeLabel": "~1.000 km (kết hợp xăng & điện)",
    "priceFromVnd": 860000000,
    "registrationFeeProfile": "contact",
    "imageUrl": "https://static-cms-prod.vinfastauto.com/vinfast-vf-wild-mau-xam-home.webp",
    "imageAlt": "VinFast VF Wild – VinFast OTC Hóc Môn",
    "detailUrl": "https://vinfasthocmon.com/xe/vf-wild/",
    "variants": [
      {
        "name": "VF Wild",
        "priceVnd": 860000000,
        "code": "HJ01V"
      }
    ],
    "colors": [],
    "specifications": null,
    "gallery": [],
    "dataNotes": [
      "Hiện mới có dữ liệu danh mục: phiên bản, giá, mã phiên bản (nếu website cung cấp), số chỗ, phân khúc, tầm hoạt động dạng nhãn và ảnh thẻ xe.",
      "Chưa crawl trang chi tiết của mẫu xe này; màu sắc, thông số kỹ thuật và thư viện ảnh chi tiết đang để trống, không tự suy đoán."
    ]
  },
  {
    "slug": "minio-green",
    "name": "Minio Green",
    "segment": "Minicar dịch vụ",
    "seatCount": 4,
    "seatLabel": "4 chỗ",
    "rangeLabel": "210 km (NEDC)",
    "priceFromVnd": 188000000,
    "registrationFeeProfile": "std",
    "imageUrl": "https://static-cms-prod.vinfastauto.com/vinfast-minio-green-mau-hong-ngang-home.webp",
    "imageAlt": "VinFast Minio Green – VinFast OTC Hóc Môn",
    "detailUrl": "https://vinfasthocmon.com/xe/minio-green/",
    "variants": [
      {
        "name": "Minio Green",
        "priceVnd": 188000000,
        "code": "TH12V"
      }
    ],
    "colors": [],
    "specifications": null,
    "gallery": [],
    "dataNotes": [
      "Hiện mới có dữ liệu danh mục: phiên bản, giá, mã phiên bản (nếu website cung cấp), số chỗ, phân khúc, tầm hoạt động dạng nhãn và ảnh thẻ xe.",
      "Chưa crawl trang chi tiết của mẫu xe này; màu sắc, thông số kỹ thuật và thư viện ảnh chi tiết đang để trống, không tự suy đoán."
    ]
  },
  {
    "slug": "herio-green",
    "name": "Herio Green",
    "segment": "A-SUV dịch vụ",
    "seatCount": 5,
    "seatLabel": "5 chỗ",
    "rangeLabel": "326 km (NEDC)",
    "priceFromVnd": 450000000,
    "registrationFeeProfile": "std",
    "imageUrl": "https://static-cms-prod.vinfastauto.com/vinfast-herio-green-mau-xam-ngang-home.webp",
    "imageAlt": "VinFast Herio Green – VinFast OTC Hóc Môn",
    "detailUrl": "https://vinfasthocmon.com/xe/herio-green/",
    "variants": [
      {
        "name": "Herio Green Tiêu chuẩn 2",
        "priceVnd": 450000000,
        "code": "GA1XV"
      },
      {
        "name": "Herio Green Tiêu chuẩn 1",
        "priceVnd": 469000000,
        "code": "GA1QV"
      }
    ],
    "colors": [],
    "specifications": null,
    "gallery": [],
    "dataNotes": [
      "Hiện mới có dữ liệu danh mục: phiên bản, giá, mã phiên bản (nếu website cung cấp), số chỗ, phân khúc, tầm hoạt động dạng nhãn và ảnh thẻ xe.",
      "Chưa crawl trang chi tiết của mẫu xe này; màu sắc, thông số kỹ thuật và thư viện ảnh chi tiết đang để trống, không tự suy đoán."
    ]
  },
  {
    "slug": "nerio-green",
    "name": "Nerio Green",
    "segment": "B-SUV dịch vụ",
    "seatCount": 5,
    "seatLabel": "5 chỗ",
    "rangeLabel": "318,6 km (NEDC)",
    "priceFromVnd": 628000000,
    "registrationFeeProfile": "std",
    "imageUrl": "https://static-cms-prod.vinfastauto.com/vinfast-nerio-green-mau-xam-ngang-home.webp",
    "imageAlt": "VinFast Nerio Green – VinFast OTC Hóc Môn",
    "detailUrl": "https://vinfasthocmon.com/xe/nerio-green/",
    "variants": [
      {
        "name": "Nerio Green",
        "priceVnd": 628000000,
        "code": null
      }
    ],
    "colors": [],
    "specifications": null,
    "gallery": [],
    "dataNotes": [
      "Hiện mới có dữ liệu danh mục: phiên bản, giá, mã phiên bản (nếu website cung cấp), số chỗ, phân khúc, tầm hoạt động dạng nhãn và ảnh thẻ xe.",
      "Chưa crawl trang chi tiết của mẫu xe này; màu sắc, thông số kỹ thuật và thư viện ảnh chi tiết đang để trống, không tự suy đoán."
    ]
  },
  {
    "slug": "limo-green",
    "name": "Limo Green",
    "segment": "MPV dịch vụ",
    "seatCount": 7,
    "seatLabel": "7 chỗ",
    "rangeLabel": "450 km (NEDC)",
    "priceFromVnd": 699000000,
    "registrationFeeProfile": "std",
    "imageUrl": "https://static-cms-prod.vinfastauto.com/vinfast-limo-green-mau-xam-home.webp",
    "imageAlt": "VinFast Limo Green – VinFast OTC Hóc Môn",
    "detailUrl": "https://vinfasthocmon.com/xe/limo-green/",
    "variants": [
      {
        "name": "Limo Green",
        "priceVnd": 699000000,
        "code": "SL1VV"
      }
    ],
    "colors": [],
    "specifications": null,
    "gallery": [],
    "dataNotes": [
      "Hiện mới có dữ liệu danh mục: phiên bản, giá, mã phiên bản (nếu website cung cấp), số chỗ, phân khúc, tầm hoạt động dạng nhãn và ảnh thẻ xe.",
      "Chưa crawl trang chi tiết của mẫu xe này; màu sắc, thông số kỹ thuật và thư viện ảnh chi tiết đang để trống, không tự suy đoán."
    ]
  },
  {
    "slug": "ec-van",
    "name": "EC Van",
    "segment": "Van chở hàng",
    "seatCount": 2,
    "seatLabel": "2 chỗ",
    "rangeLabel": "175 km (NEDC)",
    "priceFromVnd": 248000000,
    "registrationFeeProfile": "contact",
    "imageUrl": "https://static-cms-prod.vinfastauto.com/vinfast-ec-van-mau-trang-home.webp",
    "imageAlt": "VinFast EC Van – VinFast OTC Hóc Môn",
    "detailUrl": "https://vinfasthocmon.com/xe/ec-van/",
    "variants": [
      {
        "name": "EC Van Tiêu chuẩn",
        "priceVnd": 248000000,
        "code": "TG10V"
      },
      {
        "name": "EC Van Nâng cao, không cửa trượt",
        "priceVnd": 286000000,
        "code": "TG11V"
      },
      {
        "name": "EC Van Nâng cao, có cửa trượt",
        "priceVnd": 306000000,
        "code": "TG12V"
      }
    ],
    "colors": [],
    "specifications": null,
    "gallery": [],
    "dataNotes": [
      "Hiện mới có dữ liệu danh mục: phiên bản, giá, mã phiên bản (nếu website cung cấp), số chỗ, phân khúc, tầm hoạt động dạng nhãn và ảnh thẻ xe.",
      "Chưa crawl trang chi tiết của mẫu xe này; màu sắc, thông số kỹ thuật và thư viện ảnh chi tiết đang để trống, không tự suy đoán."
    ]
  }
];

export const vehicleSeedData = vehicles;

export function getVehicleBySlug(slug: string): Vehicle | undefined {
  return vehicles.find((vehicle) => vehicle.slug === slug);
}

export function formatVnd(value: number | null | undefined): string {
  if (value == null) return "Liên hệ";
  return new Intl.NumberFormat("vi-VN").format(value) + " ₫";
}
