'use client';

import { useState } from 'react';
import type { BookingType, Branch, Car } from '@/types';

interface BookingFormProps {
  cars: Car[];
  branches: Branch[];
  defaultType?: BookingType;
  defaultCarName?: string;
  defaultNote?: string;
  title?: string;
}

export default function BookingForm({
  cars,
  branches,
  defaultType = 'test-drive',
  defaultCarName = '',
  defaultNote = '',
  title = 'Đăng ký lịch hẹn',
}: BookingFormProps) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    carName: defaultCarName || cars[0]?.name || '',
    branchName: branches[0]?.name || '',
    preferredDate: new Date().toISOString().slice(0, 10),
    type: defaultType as BookingType,
    note: defaultNote,
  });
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as { error?: string; emailSent?: boolean };
      if (!res.ok) {
        throw new Error(data.error || 'Không thể gửi yêu cầu');
      }
      setResult({
        ok: true,
        message:
          'Đặt lịch thành công! Bộ phận CSKH sẽ liên hệ xác nhận trong ít phút.',
      });
      setForm((prev) => ({ ...prev, fullName: '', phone: '', email: '', note: '' }));
    } catch (error) {
      setResult({
        ok: false,
        message: error instanceof Error ? error.message : 'Có lỗi xảy ra',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="surface-3d rounded-2xl p-6 md:p-8 space-y-5"
    >
      <h2 className="text-xl font-extrabold text-[#0A0A0A] tracking-tight">{title}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
            Loại dịch vụ
          </label>
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value as BookingType })}
            className="input-3d w-full px-3.5 py-2.5 text-sm"
          >
            <option value="test-drive">Đặt lịch lái thử xe</option>
            <option value="service">Đặt lịch bảo dưỡng / sửa chữa</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
            Mẫu xe quan tâm
          </label>
          <select
            value={form.carName}
            onChange={(e) => setForm({ ...form, carName: e.target.value })}
            className="input-3d w-full px-3.5 py-2.5 text-sm"
          >
            {cars.map((car) => (
              <option key={car.slug} value={car.name}>
                {car.name}
              </option>
            ))}
            <option value="Xe khác / Bảo dưỡng">Xe khác / Bảo dưỡng</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
            Chi nhánh Showroom / Xưởng
          </label>
          <select
            value={form.branchName}
            onChange={(e) => setForm({ ...form, branchName: e.target.value })}
            className="input-3d w-full px-3.5 py-2.5 text-sm"
          >
            {branches.map((b) => (
              <option key={b.name} value={b.name}>
                {b.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
            Ngày hẹn dự kiến
          </label>
          <input
            type="date"
            value={form.preferredDate}
            onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
            required
            className="input-3d w-full px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
            Họ và tên *
          </label>
          <input
            type="text"
            placeholder="Nguyễn Văn A"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            required
            className="input-3d w-full px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
            Số điện thoại *
          </label>
          <input
            type="tel"
            placeholder="0984 698 651"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            required
            className="input-3d w-full px-3.5 py-2.5 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
          Email nhận xác nhận
        </label>
        <input
          type="email"
          placeholder="khachhang@gmail.com"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="input-3d w-full px-3.5 py-2.5 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
          Ghi chú thêm
        </label>
        <textarea
          rows={3}
          placeholder="Khung giờ mong muốn hoặc yêu cầu đặc biệt..."
          value={form.note}
          onChange={(e) => setForm({ ...form, note: e.target.value })}
          className="input-3d w-full px-3.5 py-2.5 text-sm"
        />
      </div>

      {result && (
        <div
          className={`p-3.5 rounded-xl text-sm font-medium border ${
            result.ok
              ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
              : 'bg-[#F4F4F5] text-[#0A0A0A] border-[#0A0A0A]'
          }`}
        >
          {result.message}
        </div>
      )}

      <button type="submit" disabled={submitting} className="btn-primary w-full py-3.5">
        {submitting ? 'Đang gửi thông tin...' : 'Xác Nhận Đặt Lịch'}
      </button>
    </form>
  );
}
