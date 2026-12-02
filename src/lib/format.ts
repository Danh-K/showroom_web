/**
 * Format price in Vietnamese Dong (VNĐ).
 */
export function formatVND(amount: number): string {
  if (!Number.isFinite(amount)) return 'Liên hệ';
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Estimate on-road (lăn bánh) price in Vietnam based on listed price.
 */
export function estimateRollingPrice(listedPrice: number, region: 'hcm-hn' | 'province' = 'hcm-hn') {
  const registrationRate = region === 'hcm-hn' ? 0.12 : 0.1;
  const registrationFee = Math.round(listedPrice * registrationRate);
  const licensePlateFee = region === 'hcm-hn' ? 20_000_000 : 1_000_000;
  const inspectionFee = 340_000;
  const roadFee = 1_560_000;
  const civilInsurance = 480_700;
  const total =
    listedPrice + registrationFee + licensePlateFee + inspectionFee + roadFee + civilInsurance;

  return {
    listedPrice,
    registrationFee,
    licensePlateFee,
    inspectionFee,
    roadFee,
    civilInsurance,
    total,
  };
}

/**
 * Convert Vietnamese text into a clean URL slug.
 */
export function slugify(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Inject Cloudinary auto-format and auto-quality transforms (f_auto,q_auto) when applicable.
 */
export function optimizeCloudinaryUrl(url: string, width?: number): string {
  if (!url) return '';
  if (url.includes('res.cloudinary.com') && url.includes('/upload/')) {
    const transform = width ? `f_auto,q_auto,w_${width}` : 'f_auto,q_auto';
    if (url.includes('/upload/f_auto')) return url;
    return url.replace('/upload/', `/upload/${transform}/`);
  }
  return url;
}
