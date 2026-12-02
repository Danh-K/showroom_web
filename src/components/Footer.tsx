'use client';

import { useState } from 'react';
import Link from 'next/link';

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
          branchName: 'Showroom Quận 7 (TP.HCM)',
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
              <span>📞</span> Hotline: 0901 234 567
            </p>
            <p>
              <span>📧</span> Email: sales@dreamvehicle.vn
            </p>
            <p>
              <span>🕒</span> Giờ mở cửa: 08:00 - 19:00 (Thứ 2 - CN)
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
              <span>📍</span> 128 Nguyễn Văn Linh, Quận 7, TP.HCM
            </p>
            <p>68 Phạm Hùng, Nam Từ Liêm, Hà Nội</p>
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3920.023524614862!2d106.7168964!3d10.7326689!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f84a83b1c0f%3A0x8c1e7e8f1c7a5f3b!2zUXXhuq1uIDcsIEjhu5MgQ2jDrSBNaW5o!5e0!3m2!1svi!2svn!4v1700000000000!5m2!1svi!2svn"
                width="100%"
                height="150"
                style={{ border: 0, borderRadius: '10px', filter: 'grayscale(100%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Bản đồ Showroom Dream Vehicle"
              />
            </div>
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
        <p>&copy; {new Date().getFullYear()} Dream Vehicle Việt Nam. Bản quyền được bảo lưu.</p>
      </div>
    </footer>
  );
}
