import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BUSINESS_INFO } from '@/lib/business';
import VehicleDetailsClient from '@/components/VehicleDetailsClient';
import { formatVND } from '@/lib/format';
import { getCarBySlug } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const car = await getCarBySlug(slug);
  if (!car) {
    return { title: `Không tìm thấy mẫu xe | ${BUSINESS_INFO.brandName}` };
  }

  return {
    title: `${car.name} - Giá ${formatVND(car.price)} | ${BUSINESS_INFO.brandName}`,
    description:
      car.description ||
      `${car.name} (${car.category}) - Động cơ ${car.specs.engine}, công suất ${car.specs.power}.`,
    openGraph: {
      title: `${car.name} | ${BUSINESS_INFO.brandName}`,
      description: car.description || `Giá niêm yết ${formatVND(car.price)}`,
      images: [car.thumbnail],
    },
  };
}

export default async function MauXeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const car = await getCarBySlug(slug);
  if (!car) {
    notFound();
  }

  return <VehicleDetailsClient key={car.slug} car={car} />;
}
