import type { Metadata } from 'next';
import AdminDashboardClient from '@/components/AdminDashboardClient';
import { isAdminAuthenticated } from '@/lib/auth';
import { getBookings, getCars, getPosts } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Quản Trị Hệ Thống | Dream Vehicle',
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  const [cars, posts, bookings] = await Promise.all([
    getCars(),
    getPosts(),
    authenticated ? getBookings() : Promise.resolve([]),
  ]);

  return (
    <AdminDashboardClient
      initialAuthenticated={authenticated}
      initialCars={cars}
      initialBookings={bookings}
      initialPosts={posts}
    />
  );
}
