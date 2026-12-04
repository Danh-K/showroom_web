'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BUSINESS_INFO } from '@/lib/business';

export default function Footer() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    note: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          carName: 'Tư vấn nhanh từ Footer',
          branchName: BUSINESS_INFO.showroomName,
          preferredDate: new Date().toISOString().slice(0, 10),
          type: 'test-drive',
          note: formData.note,
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      setFormData({ fullName: '', phone: '', email: '', note: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Liên Hệ Showroom</h3>
          <div className="contact-info">
            <p>
              <span>📞</span> Tổng đài:{' '}
              <a href={BUSINESS_INFO.hotlineTel}>{BUSINESS_INFO.hotline}</a>
            </p>
            <p>
              <span>📞</span> Kinh doanh:{' '}
              <a href={BUSINESS_INFO.salesPhoneTel}>{BUSINESS_INFO.salesPhone}</a>
            </p>
            <p>
              <span>📧</span>{' '}
              <a href={`mailto:${BUSINESS_INFO.email}`}>{BUSINESS_INFO.email}</a>
            </p>
            <p>
              <span>🕒</span> {BUSINESS_INFO.workingHours}
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-zinc-300">
            <Link href="/mau-xe" className="hover:text-white underline underline-offset-4">
              Mẫu xe
            </Link>
            <Link href="/so-sanh-xe" className="hover:text-white underline underline-offset-4">
              So sánh xe
            </Link>
            <Link href="/lai-thu" className="hover:text-white underline underline-offset-4">
              Đặt lịch lái thử
            </Link>
            <Link href="/cam-nang" className="hover:text-white underline underline-offset-4">
              Cẩm nang
            </Link>
          </div>
        </div>

        <div className="footer-section">
          <h3>Địa Chỉ Showroom</h3>
          <div className="location-info">
            <p>
              <span>📍</span> {BUSINESS_INFO.showroomAddress}
            </p>
            <div className="map-container">
              <iframe
                src={BUSINESS_INFO.mapEmbedUrl}
                width="100%"
                height="150"
                style={{ border: 0, borderRadius: '10px', filter: 'grayscale(100%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Bản đồ ${BUSINESS_INFO.showroomName}`}
              />
            </div>
            <a
              href={BUSINESS_INFO.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-3 text-sm text-zinc-300 underline underline-offset-4 hover:text-white"
            >
              Chỉ đường đến showroom →
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h3>Tư Vấn Nhanh</h3>
          <form onSubmit={handleSubmit} className="contact-form">
            <input
              type="text"
              placeholder="Họ và tên của bạn"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              required
            />
            <input
              type="tel"
              placeholder="Số điện thoại"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
            />
            <input
              type="email"
              placeholder="Email (tùy chọn)"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <textarea
              placeholder="Dòng xe hoặc nội dung bạn quan tâm..."
              value={formData.note}
              onChange={(e) => setFormData({ ...formData, note: e.target.value })}
              required
            />
            <button type="submit" disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Đang gửi...' : 'Gửi Yêu Cầu Tư Vấn'}
            </button>
            {status === 'success' && (
              <p className="text-zinc-200 text-sm font-medium">
                Đã nhận thông tin! Chuyên viên sẽ liên hệ bạn sớm.
              </p>
            )}
            {status === 'error' && (
              <p className="text-zinc-300 text-sm font-medium">
                Gửi thất bại, vui lòng thử lại.
              </p>
            )}
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="max-w-5xl mx-auto px-4 space-y-1">
          <p>
            © 2026 {BUSINESS_INFO.brandName} - Đại lý 3S. Đại lý ủy quyền VinFast.
          </p>
          <p>
            {BUSINESS_INFO.brandName} - Đại lý 3S là đại lý ủy quyền của VinFast. Đây không phải là
            website chính thức của VinFast. Trang chính thức của hãng:{' '}
            <a href="https://vinfastauto.com/vn_vi" target="_blank" rel="noreferrer">
              https://vinfastauto.com/vn_vi
            </a>
          </p>
          <p>
            Đơn vị sở hữu: {BUSINESS_INFO.legalEntity} (MST: {BUSINESS_INFO.taxCode}).
          </p>
          <p>Trụ sở chính: {BUSINESS_INFO.legalAddress}</p>
          <p>Người đại diện theo pháp luật: {BUSINESS_INFO.legalRepresentative}</p>
          <p>{BUSINESS_INFO.businessRegistration}</p>
        </div>
      </div>
    </footer>
  );
}
