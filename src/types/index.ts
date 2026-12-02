export type CarCategory = 'Sedan' | 'SUV' | 'Hatchback' | 'Bán tải';
export type CarUsageType = 'personal' | 'service';

export interface CarSpecs {
  engine: string;
  power: string;
  transmission: string;
  dimensions: string;
  fuelConsumption: string;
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
