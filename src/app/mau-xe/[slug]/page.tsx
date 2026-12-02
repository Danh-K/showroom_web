import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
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
    return { title: 'Không tìm thấy mẫu xe | Dream Vehicle' };
  }

  return {
    title: `${car.name} - Giá ${formatVND(car.price)} | Dream Vehicle`,
    description:
      car.description ||
      `${car.name} (${car.category}) - Động cơ ${car.specs.engine}, công suất ${car.specs.power}.`,
    openGraph: {
      title: `${car.name} | Dream Vehicle`,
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

  return <VehicleDetailsClient car={car} />;
}
