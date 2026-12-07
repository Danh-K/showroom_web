import type { Vehicle } from '@/lib/vehicle-seed-data';

export type CarCategory =
  | 'Sedan'
  | 'SUV'
  | 'Hatchback'
  | 'Bán tải'
  | 'Minicar'
  | 'A-SUV'
  | 'B-SUV'
  | 'C-SUV'
  | 'D-SUV'
  | 'E-SUV'
  | 'MPV'
  | 'Bán tải điện'
  | 'Xe dịch vụ'
  | 'A-SUV dịch vụ'
  | 'B-SUV dịch vụ'
  | 'MPV dịch vụ'
  | 'Minicar dịch vụ'
  | 'Van chở hàng';
export type CarUsageType = 'personal' | 'service';

export interface CarSpecs {
  engine: string;
  power: string;
  dimensions: string;
  seats: number;
}

export interface Car {
  _id?: string;
  name: string;
  slug: string;
  category: CarCategory;
  usageType: CarUsageType;
  range: string;
  price: number;
  thumbnail: string;
  gallery: string[];
  specs: CarSpecs;
  vehicleData?: Vehicle;
  description?: string;
  isFeatured: boolean;
  createdAt: string;
}

export type BookingType = 'test-drive' | 'service';
export type BookingStatus = 'pending' | 'contacted';

export interface Booking {
  _id?: string;
  fullName: string;
  phone: string;
  email: string;
  carName: string;
  branchName: string;
  preferredDate: string;
  type: BookingType;
  note?: string;
  status: BookingStatus;
  createdAt: string;
}

export interface Post {
  _id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  metaTitle: string;
  metaDescription: string;
  publishedAt: string;
}

export interface Branch {
  _id?: string;
  name: string;
  address: string;
  hotline: string;
  workingHours: string;
  mapEmbedUrl: string;
}

export type PromotionType = 'promotion' | 'service';

export interface Promotion {
  _id?: string;
  title: string;
  slug: string;
  type: PromotionType;
  summary: string;
  content: string;
  thumbnail: string;
  validUntil: string;
  isActive: boolean;
  createdAt: string;
}
