'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const NAV_ITEMS = [
  { href: '/', label: 'Trang chủ' },
  { href: '/mau-xe', label: 'Mẫu xe' },
  { href: '/so-sanh-xe', label: 'So sánh xe' },
  { href: '/lai-thu', label: 'Lái thử' },
  { href: '/xuong-dich-vu', label: 'Xưởng dịch vụ' },
  { href: '/cam-nang', label: 'Cẩm nang' },
  { href: '/lien-he', label: 'Liên hệ' },
  { href: '/admin', label: 'Quản trị' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="navbar">
      <Link href="/" className="logo" onClick={() => setMobileOpen(false)}>
        <span
          className="w-7 h-7 rounded-lg bg-[#0A0A0A] text-white inline-flex items-center justify-center text-xs font-extrabold tracking-tight shadow-[0_3px_10px_rgba(10,10,10,0.28),inset_0_1px_0_rgba(255,255,255,0.22)]"
          aria-hidden="true"
        >
          DV
        </span>
        <span>Dream Vehicle</span>
      </Link>

      <button
        type="button"
        className="md:hidden px-3 py-1.5 rounded-xl border border-[#E4E4E7] bg-white text-[#0A0A0A] text-base font-semibold shadow-[0_2px_8px_rgba(10,10,10,0.08)] hover:border-[#0A0A0A] transition"
        aria-label="Mở menu điều hướng"
        onClick={() => setMobileOpen((prev) => !prev)}
      >
        {mobileOpen ? '✕' : '☰'}
      </button>

      <nav
        className={`${
          mobileOpen
            ? 'flex flex-col gap-2 absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl border-b border-[#E4E4E7] p-4 shadow-[0_18px_36px_-10px_rgba(10,10,10,0.16)]'
            : 'hidden'
        } md:flex md:static md:flex-row md:items-center md:gap-1.5 md:p-0 md:border-none md:shadow-none md:bg-transparent nav-links`}
      >
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={isActive ? 'active' : ''}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
