import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import FloatingActions from '@/components/FloatingActions';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { BUSINESS_INFO } from '@/lib/business';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${BUSINESS_INFO.brandName} | Showroom VinFast`,
  description:
    `${BUSINESS_INFO.showroomDescription}. Bán xe, giao xe toàn quốc tại ${BUSINESS_INFO.showroomAddress}.`,
  icons: {
    icon: '/vinfast-otc-hoc-mon-logo.png',
    shortcut: '/vinfast-otc-hoc-mon-logo.png',
    apple: '/vinfast-otc-hoc-mon-logo.png',
  },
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
