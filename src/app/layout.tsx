import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import FloatingActions from '@/components/FloatingActions';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Dream Vehicle | Showroom Ô Tô Chính Hãng & Dịch Vụ Lái Thử',
  description:
    'Hệ thống showroom phân phối ô tô chính hãng, so sánh thông số xe, đặt lịch lái thử và xưởng dịch vụ bảo dưỡng chuyên nghiệp.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={plusJakartaSans.variable}>
      <body className={plusJakartaSans.className}>
        <Navbar />
        <main className="min-h-[70vh]">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
