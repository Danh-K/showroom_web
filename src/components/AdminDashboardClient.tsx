'use client';

import { useState } from 'react';
import { formatVND, slugify } from '@/lib/format';
import type { Booking, Car, CarCategory, CarUsageType, Post, Promotion, PromotionType } from '@/types';

interface AdminDashboardClientProps {
  initialAuthenticated: boolean;
  initialCars: Car[];
  initialBookings: Booking[];
  initialPosts: Post[];
  initialPromotions: Promotion[];
}

const CATEGORIES: CarCategory[] = [
  'Sedan',
  'SUV',
  'Hatchback',
  'Bán tải',
  'Minicar',
  'A-SUV',
  'B-SUV',
  'C-SUV',
  'D-SUV',
  'E-SUV',
  'MPV',
  'Bán tải điện',
  'Xe dịch vụ',
  'A-SUV dịch vụ',
  'B-SUV dịch vụ',
  'MPV dịch vụ',
  'Minicar dịch vụ',
  'Van chở hàng',
];

const EMPTY_CAR_FORM = {
  name: '',
  slug: '',
  category: 'SUV' as CarCategory,
  usageType: 'personal' as CarUsageType,
  range: '',
  price: '',
  thumbnail: '',
  galleryText: '',
  engine: '',
  power: '',
  dimensions: '',
  seats: '5',
  description: '',
  isFeatured: true,
};

export default function AdminDashboardClient({
  initialAuthenticated,
  initialCars,
  initialBookings,
  initialPosts,
  initialPromotions,
}: AdminDashboardClientProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<'cars' | 'bookings' | 'posts' | 'promotions'>('cars');
  const [bookingFilter, setBookingFilter] = useState<'all' | 'pending' | 'contacted'>('all');

  const [cars, setCars] = useState<Car[]>(initialCars);
  const [bookings, setBookings] = useState<Booking[]>(initialBookings);
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [promotions, setPromotions] = useState<Promotion[]>(initialPromotions);

  const [uploading, setUploading] = useState(false);
  const [replacingCars, setReplacingCars] = useState(false);
  const [notice, setNotice] = useState('');
  const [editingCarId, setEditingCarId] = useState<string | null>(null);
  const [editingPromotionId, setEditingPromotionId] = useState<string | null>(null);

  const [carForm, setCarForm] = useState(EMPTY_CAR_FORM);
  const [promotionForm, setPromotionForm] = useState({
    title: '',
    slug: '',
    type: 'promotion' as PromotionType,
    summary: '',
    content: '',
    thumbnail: '',
    validUntil: '',
    isActive: true,
  });

  const [postForm, setPostForm] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    coverImage: '',
    metaTitle: '',
    metaDescription: '',
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      const data = (await res.json()) as { error?: string };
      setAuthError(data.error || 'Đăng nhập thất bại');
      return;
    }
    setAuthenticated(true);
    setPassword('');
    const [bookingsRes, promotionsRes] = await Promise.all([
      fetch('/api/bookings'),
      fetch('/api/promotions?all=true'),
    ]);
    if (bookingsRes.ok) {
      const data = (await bookingsRes.json()) as { bookings: Booking[] };
      setBookings(data.bookings);
    }
    if (promotionsRes.ok) {
      const data = (await promotionsRes.json()) as { promotions: Promotion[] };
      setPromotions(data.promotions);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/login', { method: 'DELETE' });
    setAuthenticated(false);
  };

  const uploadToCloudinary = async (file: File): Promise<string> => {
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      throw new Error(
        'Chưa cấu hình NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME và NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET trong biến môi trường.'
      );
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);

    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: 'POST',
      body: formData,
    });
    if (!res.ok) {
      throw new Error('Upload ảnh lên Cloudinary thất bại');
    }
    const data = (await res.json()) as { secure_url: string };
    return data.secure_url;
  };

  const handleCarImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    target: 'thumbnail' | 'gallery'
  ) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setUploading(true);
    setNotice('');
    try {
      const urls = await Promise.all(files.map(uploadToCloudinary));
      if (target === 'thumbnail') {
        setCarForm((prev) => ({ ...prev, thumbnail: urls[0] }));
      } else {
        setCarForm((prev) => ({
          ...prev,
          galleryText: [prev.galleryText, ...urls].filter(Boolean).join('\n'),
        }));
      }
      setNotice('Upload ảnh Cloudinary thành công!');
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Lỗi upload ảnh');
    } finally {
      setUploading(false);
    }
  };

  const handlePostImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setNotice('');
    try {
      const url = await uploadToCloudinary(file);
      setPostForm((prev) => ({ ...prev, coverImage: url }));
      setNotice('Upload ảnh bìa bài viết thành công!');
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Lỗi upload ảnh');
    } finally {
      setUploading(false);
    }
  };

  const handlePromotionImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setNotice('');
    try {
      const url = await uploadToCloudinary(file);
      setPromotionForm((prev) => ({ ...prev, thumbnail: url }));
      setNotice('Upload ảnh ưu đãi/dịch vụ thành công!');
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Lỗi upload ảnh');
    } finally {
      setUploading(false);
    }
  };

  const handleStartEditCar = (car: Car) => {
    if (!car._id) return;
    setEditingCarId(car._id);
    setCarForm({
      name: car.name,
      slug: car.slug,
      category: car.category,
      usageType: car.usageType || 'personal',
      range: car.range || '',
      price: String(car.price),
      thumbnail: car.thumbnail,
      galleryText: (car.gallery || []).join('\n'),
      engine: car.specs.engine || '',
      power: car.specs.power || '',
      dimensions: car.specs.dimensions || '',
      seats: String(car.specs.seats || 5),
      description: car.description || '',
      isFeatured: Boolean(car.isFeatured),
    });
    setNotice(`Đang chỉnh sửa mẫu xe: ${car.name}`);
  };

  const handleCancelEditCar = () => {
    setEditingCarId(null);
    setCarForm(EMPTY_CAR_FORM);
    setNotice('');
  };

  const handleReplaceCarsWithSeed = async () => {
    const confirmed = window.confirm(
      'Thao tác này sẽ xóa toàn bộ xe đang lưu và thay bằng 17 mẫu xe trong seed-data. Bạn có muốn tiếp tục không?'
    );
    if (!confirmed) return;

    setReplacingCars(true);
    setNotice('');
    try {
      const response = await fetch('/api/admin/seed-cars', { method: 'POST' });
      const result = (await response.json()) as { replacedCount?: number; error?: string };
      if (!response.ok) {
        throw new Error(result.error || 'Không thể cập nhật danh sách xe');
      }

      const carsResponse = await fetch('/api/cars');
      if (!carsResponse.ok) {
        setNotice(`Đã thay ${result.replacedCount || 0} mẫu xe. Vui lòng tải lại trang.`);
        return;
      }

      const data = (await carsResponse.json()) as { cars: Car[] };
      setCars(data.cars);
      setNotice(`Đã thay toàn bộ danh sách bằng ${result.replacedCount || 0} mẫu xe mới.`);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'Lỗi cập nhật danh sách xe');
    } finally {
      setReplacingCars(false);
    }
  };

  const handleSaveCar = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice('');
    const gallery = carForm.galleryText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload = {
      name: carForm.name,
      slug: carForm.slug || slugify(carForm.name),
      category: carForm.category,
      usageType: carForm.usageType,
      range: carForm.range || 'Đang cập nhật',
      price: Number(carForm.price),
      thumbnail: carForm.thumbnail,
      gallery: gallery.length > 0 ? gallery : [carForm.thumbnail],
      specs: {
        engine: carForm.engine,
        power: carForm.power,
        dimensions: carForm.dimensions,
        seats: Number(carForm.seats) || 5,
      },
      description: carForm.description,
      isFeatured: carForm.isFeatured,
    };

    if (editingCarId) {
      const res = await fetch(`/api/cars/${editingCarId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setNotice(data.error || 'Không thể cập nhật mẫu xe');
        return;
      }
      setCars((prev) =>
        prev.map((c) => (c._id === editingCarId ? { ...c, ...payload } : c))
      );
      setEditingCarId(null);
      setCarForm(EMPTY_CAR_FORM);
      setNotice('Đã cập nhật thông tin mẫu xe!');
      return;
    }

    const res = await fetch('/api/cars', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = (await res.json()) as { car?: Car; error?: string };
    if (!res.ok || !data.car) {
      setNotice(data.error || 'Không thể lưu mẫu xe');
      return;
    }

    setCars((prev) => [data.car!, ...prev]);
    setCarForm(EMPTY_CAR_FORM);
    setNotice('Đã thêm mẫu xe mới vào hệ thống!');
  };

  const handleDeleteCar = async (id?: string) => {
    if (!id) return;
    const res = await fetch(`/api/cars/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setCars((prev) => prev.filter((c) => c._id !== id));
      if (editingCarId === id) {
        handleCancelEditCar();
      }
    }
  };

  const handleToggleBookingStatus = async (booking: Booking) => {
    if (!booking._id) return;
    const nextStatus = booking.status === 'pending' ? 'contacted' : 'pending';
    const res = await fetch(`/api/bookings/${booking._id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setBookings((prev) =>
        prev.map((b) => (b._id === booking._id ? { ...b, status: nextStatus } : b))
      );
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice('');
    const res = await fetch('/api/posts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...postForm,
        slug: postForm.slug || slugify(postForm.title),
      }),
    });
    const data = (await res.json()) as { post?: Post; error?: string };
    if (!res.ok || !data.post) {
      setNotice(data.error || 'Không thể đăng bài viết');
      return;
    }
    setPosts((prev) => [data.post!, ...prev]);
    setPostForm({
      title: '',
      slug: '',
      excerpt: '',
      content: '',
      coverImage: '',
      metaTitle: '',
      metaDescription: '',
    });
    setNotice('Đã đăng bài viết Cẩm nang mới!');
  };

  const handleDeletePost = async (id?: string) => {
    if (!id) return;
    const res = await fetch(`/api/posts/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setPosts((prev) => prev.filter((p) => p._id !== id));
    }
  };

  const resetPromotionForm = () => {
    setEditingPromotionId(null);
    setPromotionForm({
      title: '',
      slug: '',
      type: 'promotion',
      summary: '',
      content: '',
      thumbnail: '',
      validUntil: '',
      isActive: true,
    });
  };

  const handleStartEditPromotion = (promotion: Promotion) => {
    if (!promotion._id) return;
    setEditingPromotionId(promotion._id);
    setPromotionForm({
      title: promotion.title,
      slug: promotion.slug,
      type: promotion.type,
      summary: promotion.summary,
      content: promotion.content,
      thumbnail: promotion.thumbnail,
      validUntil: promotion.validUntil || '',
      isActive: promotion.isActive,
    });
    setNotice(`Đang chỉnh sửa: ${promotion.title}`);
  };

  const handleSavePromotion = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice('');
    const payload = {
      ...promotionForm,
      slug: promotionForm.slug || slugify(promotionForm.title),
    };
    const res = await fetch(
      editingPromotionId ? `/api/promotions/${editingPromotionId}` : '/api/promotions',
      {
        method: editingPromotionId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }
    );
    const data = (await res.json()) as { promotion?: Promotion; error?: string };
    if (!res.ok) {
      setNotice(data.error || 'Không thể lưu ưu đãi/dịch vụ');
      return;
    }

    if (editingPromotionId) {
      setPromotions((prev) =>
        prev.map((item) => (item._id === editingPromotionId ? { ...item, ...payload } : item))
      );
      setNotice('Đã cập nhật ưu đãi/dịch vụ!');
    } else if (data.promotion) {
      setPromotions((prev) => [data.promotion!, ...prev]);
      setNotice('Đã thêm ưu đãi/dịch vụ mới!');
    }
    resetPromotionForm();
  };

  const handleTogglePromotion = async (promotion: Promotion) => {
    if (!promotion._id) return;
    const isActive = !promotion.isActive;
    const res = await fetch(`/api/promotions/${promotion._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive }),
    });
    if (!res.ok) {
      setNotice('Không thể thay đổi trạng thái ưu đãi/dịch vụ');
      return;
    }
    setPromotions((prev) =>
      prev.map((item) => (item._id === promotion._id ? { ...item, isActive } : item))
    );
  };

  const handleDeletePromotion = async (id?: string) => {
    if (!id) return;
    const res = await fetch(`/api/promotions/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setPromotions((prev) => prev.filter((item) => item._id !== id));
      if (editingPromotionId === id) resetPromotionForm();
    } else {
      setNotice('Không thể xóa ưu đãi/dịch vụ');
    }
  };

  const filteredBookings = bookings.filter((b) =>
    bookingFilter === 'all' ? true : b.status === bookingFilter
  );

  if (!authenticated) {
    return (
      <div className="admin-dashboard max-w-md mx-auto my-16 px-4">
        <div className="surface-3d p-8 rounded-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-[#F4F4F5] border border-[#E4E4E7] text-[11px] font-bold uppercase tracking-widest text-zinc-600 mb-3">
            Hệ thống quản trị
          </span>
          <h1 className="text-2xl font-extrabold text-[#0A0A0A] mb-2 tracking-tight">
            Đăng nhập Quản trị
          </h1>
          <p className="text-sm text-zinc-600 mb-6">
            Sử dụng mật khẩu cấu hình trong biến môi trường{' '}
            <code className="px-1.5 py-0.5 rounded bg-[#F4F4F5] border border-[#E4E4E7] text-xs font-semibold text-[#0A0A0A]">
              ADMIN_PASSWORD
            </code>
            .
          </p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5"
              >
                Mật khẩu quản trị
              </label>
              <input
                id="admin-password"
                type="password"
                placeholder="Nhập mật khẩu quản trị..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="input-3d w-full px-3.5 py-2.5 text-sm"
              />
            </div>
            {authError && (
              <p className="text-sm font-semibold text-[#0A0A0A] bg-[#F4F4F5] border border-[#D4D4D8] px-3 py-2 rounded-lg">
                {authError}
              </p>
            )}
            <button type="submit" className="btn-primary w-full py-3">
              Đăng nhập Admin
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard max-w-6xl mx-auto px-4 py-10 space-y-6">
      {/* Header quản trị */}
      <div className="surface-3d rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-zinc-500">
            VinFast OTC Hóc Môn Workspace
          </span>
          <h1 className="text-2xl md:text-3xl font-extrabold text-[#0A0A0A] tracking-tight mt-0.5">
            Bảng Điều Khiển Quản Trị
          </h1>
          <p className="text-sm text-zinc-600 mt-1">
            Quản lý danh mục xe, lịch hẹn khách hàng và bài viết Cẩm nang SEO
          </p>
        </div>
        <button type="button" onClick={handleLogout} className="btn-secondary">
          Đăng xuất
        </button>
      </div>

      {notice && (
        <div className="px-4 py-3 rounded-xl bg-white border border-[#0A0A0A] text-[#0A0A0A] text-sm font-semibold shadow-[0_6px_16px_-6px_rgba(10,10,10,0.16)] flex items-center justify-between gap-3">
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice('')}
            className="text-xs text-zinc-500 hover:text-[#0A0A0A] font-bold"
          >
            Đóng
          </button>
        </div>
      )}

      {/* Thanh chuyển tab dạng 3D */}
      <div className="inline-flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white border border-[#E4E4E7] shadow-[0_4px_14px_-4px_rgba(10,10,10,0.08)]">
        <button
          type="button"
          onClick={() => setActiveTab('cars')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            activeTab === 'cars'
              ? 'bg-[#0A0A0A] text-white shadow-[0_4px_12px_rgba(10,10,10,0.24)]'
              : 'text-zinc-600 hover:text-[#0A0A0A] hover:bg-[#F8F9FA]'
          }`}
        >
          Mẫu xe ({cars.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('bookings')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            activeTab === 'bookings'
              ? 'bg-[#0A0A0A] text-white shadow-[0_4px_12px_rgba(10,10,10,0.24)]'
              : 'text-zinc-600 hover:text-[#0A0A0A] hover:bg-[#F8F9FA]'
          }`}
        >
          Đặt lịch ({bookings.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('posts')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            activeTab === 'posts'
              ? 'bg-[#0A0A0A] text-white shadow-[0_4px_12px_rgba(10,10,10,0.24)]'
              : 'text-zinc-600 hover:text-[#0A0A0A] hover:bg-[#F8F9FA]'
          }`}
        >
          Cẩm nang ({posts.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('promotions')}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            activeTab === 'promotions'
              ? 'bg-[#0A0A0A] text-white shadow-[0_4px_12px_rgba(10,10,10,0.24)]'
              : 'text-zinc-600 hover:text-[#0A0A0A] hover:bg-[#F8F9FA]'
          }`}
        >
          Ưu đãi &amp; Dịch vụ ({promotions.length})
        </button>
      </div>

      {/* Tab 1: Quản lý mẫu xe (Thêm / Sửa / Xóa) */}
      {activeTab === 'cars' && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
          <form
            onSubmit={handleSaveCar}
            className="lg:col-span-2 surface-3d p-6 rounded-2xl space-y-4"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E4E4E7]">
              <h2 className="font-extrabold text-lg text-[#0A0A0A]">
                {editingCarId ? 'Chỉnh sửa mẫu xe' : 'Thêm mẫu xe mới'}
              </h2>
              {editingCarId && (
                <button
                  type="button"
                  onClick={handleCancelEditCar}
                  className="text-xs font-semibold text-zinc-600 hover:text-[#0A0A0A] underline"
                >
                  Hủy sửa
                </button>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                Tên mẫu xe *
              </label>
              <input
                type="text"
                placeholder="VD: Toyota Camry 2.5Q"
                value={carForm.name}
                onChange={(e) => setCarForm({ ...carForm, name: e.target.value })}
                required
                className="input-3d w-full px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                  Phân khúc
                </label>
                <select
                  value={carForm.category}
                  onChange={(e) =>
                    setCarForm({ ...carForm, category: e.target.value as CarCategory })
                  }
                  className="input-3d w-full px-3 py-2.5 text-sm"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                  Giá niêm yết (VNĐ) *
                </label>
                <input
                  type="number"
                  placeholder="1220000000"
                  value={carForm.price}
                  onChange={(e) => setCarForm({ ...carForm, price: e.target.value })}
                  required
                  className="input-3d w-full px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                  Loại hình sử dụng
                </label>
                <select
                  value={carForm.usageType}
                  onChange={(e) =>
                    setCarForm({ ...carForm, usageType: e.target.value as CarUsageType })
                  }
                  className="input-3d w-full px-3 py-2.5 text-sm"
                >
                  <option value="personal">Xe cá nhân</option>
                  <option value="service">Xe dịch vụ</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                  Quãng đường
                </label>
                <input
                  type="text"
                  placeholder="VD: 480 km (NEDC)"
                  value={carForm.range}
                  onChange={(e) => setCarForm({ ...carForm, range: e.target.value })}
                  className="input-3d w-full px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="space-y-2 p-3.5 rounded-xl bg-[#F8F9FA] border border-[#E4E4E7]">
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600">
                Ảnh đại diện (Cloudinary / URL) *
              </label>
              <input
                type="url"
                placeholder="https://res.cloudinary.com/..."
                value={carForm.thumbnail}
                onChange={(e) => setCarForm({ ...carForm, thumbnail: e.target.value })}
                required
                className="input-3d w-full px-3.5 py-2 text-sm bg-white"
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleCarImageUpload(e, 'thumbnail')}
                disabled={uploading}
                className="block w-full text-xs text-zinc-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border file:border-[#D4D4D8] file:bg-white file:text-xs file:font-semibold file:text-[#0A0A0A] hover:file:bg-[#0A0A0A] hover:file:text-white transition"
              />
            </div>

            <div className="space-y-2 p-3.5 rounded-xl bg-[#F8F9FA] border border-[#E4E4E7]">
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600">
                Thư viện ảnh (mỗi dòng 1 URL)
              </label>
              <textarea
                rows={2}
                placeholder="URL ảnh phụ..."
                value={carForm.galleryText}
                onChange={(e) => setCarForm({ ...carForm, galleryText: e.target.value })}
                className="input-3d w-full px-3.5 py-2 text-sm bg-white"
              />
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={(e) => handleCarImageUpload(e, 'gallery')}
                disabled={uploading}
                className="block w-full text-xs text-zinc-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border file:border-[#D4D4D8] file:bg-white file:text-xs file:font-semibold file:text-[#0A0A0A] hover:file:bg-[#0A0A0A] hover:file:text-white transition"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                  Động cơ
                </label>
                <input
                  type="text"
                  placeholder="1.5L Turbo"
                  value={carForm.engine}
                  onChange={(e) => setCarForm({ ...carForm, engine: e.target.value })}
                  className="input-3d w-full px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                  Công suất
                </label>
                <input
                  type="text"
                  placeholder="160 HP"
                  value={carForm.power}
                  onChange={(e) => setCarForm({ ...carForm, power: e.target.value })}
                  className="input-3d w-full px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                  Kích thước (DxRxC)
                </label>
                <input
                  type="text"
                  placeholder="4691 x 1866 x 1691"
                  value={carForm.dimensions}
                  onChange={(e) => setCarForm({ ...carForm, dimensions: e.target.value })}
                  className="input-3d w-full px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                  Số chỗ ngồi
                </label>
                <input
                  type="number"
                  placeholder="5"
                  value={carForm.seats}
                  onChange={(e) => setCarForm({ ...carForm, seats: e.target.value })}
                  className="input-3d w-full px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                Mô tả nổi bật
              </label>
              <textarea
                rows={3}
                placeholder="Mô tả trang bị an toàn, tiện nghi nổi bật..."
                value={carForm.description}
                onChange={(e) => setCarForm({ ...carForm, description: e.target.value })}
                className="input-3d w-full px-3.5 py-2.5 text-sm"
              />
            </div>

            <label className="flex items-center gap-2.5 text-sm font-medium text-[#18181B] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={carForm.isFeatured}
                onChange={(e) => setCarForm({ ...carForm, isFeatured: e.target.checked })}
                className="w-4 h-4 accent-[#0A0A0A] rounded"
              />
              Hiển thị trong danh sách Xe nổi bật
            </label>

            <button type="submit" disabled={uploading} className="btn-primary w-full py-3">
              {uploading
                ? 'Đang upload ảnh...'
                : editingCarId
                ? 'Cập nhật mẫu xe'
                : 'Lưu mẫu xe mới'}
            </button>
          </form>

          <div className="lg:col-span-3 space-y-3">
            <div className="card-3d flex flex-wrap items-center justify-between gap-3 p-4">
              <p className="text-sm text-zinc-700">
                Đồng bộ lại toàn bộ danh sách bằng dữ liệu seed VinFast.
              </p>
              <button
                type="button"
                onClick={handleReplaceCarsWithSeed}
                disabled={replacingCars}
                className="btn-secondary px-3 py-1.5 text-xs"
              >
                {replacingCars ? 'Đang thay danh sách...' : 'Thay toàn bộ bằng seed'}
              </button>
            </div>
            {cars.map((car) => (
              <div
                key={car.slug}
                className="card-3d p-4 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <img
                    src={car.thumbnail}
                    alt={car.name}
                    className="w-24 aspect-[16/10] object-contain p-1.5 bg-[#F8F9FA] rounded-xl border border-[#E4E4E7] shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="font-bold text-[#0A0A0A] truncate">{car.name}</div>
                    <div className="text-xs text-zinc-500 mt-0.5">
                      {car.category} • {formatVND(car.price)}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {car._id && (
                    <button
                      type="button"
                      onClick={() => handleStartEditCar(car)}
                      className="btn-secondary px-3 py-1.5 text-xs"
                    >
                      Sửa
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDeleteCar(car._id)}
                    className="px-3 py-1.5 text-xs font-semibold text-[#0A0A0A] bg-[#F4F4F5] border border-[#D4D4D8] rounded-lg hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A] transition"
                  >
                    Xóa
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Quản lý lịch hẹn */}
      {activeTab === 'bookings' && (
        <div className="surface-3d rounded-2xl overflow-hidden">
          <div className="px-6 py-4 bg-[#F8F9FA] border-b border-[#E4E4E7] flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-extrabold text-base text-[#0A0A0A]">
                Danh Sách Lịch Hẹn Khách Hàng
              </h2>
              <p className="text-xs text-zinc-500">
                Nhấn vào nút trạng thái để chuyển đổi giữa Chờ xử lý và Đã liên hệ.
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'pending', label: 'Chờ xử lý' },
                  { id: 'contacted', label: 'Đã liên hệ' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setBookingFilter(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    bookingFilter === item.id
                      ? 'bg-[#0A0A0A] text-white shadow-sm'
                      : 'bg-white text-zinc-600 border border-[#E4E4E7] hover:border-[#0A0A0A]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            {filteredBookings.length === 0 ? (
              <p className="p-8 text-sm text-zinc-500 text-center">
                Chưa có lịch hẹn phù hợp trong hệ thống.
              </p>
            ) : (
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-[#F4F4F5] border-b border-[#E4E4E7] text-xs uppercase tracking-wider text-zinc-600">
                  <tr>
                    <th className="px-5 py-3.5 font-bold">Khách hàng</th>
                    <th className="px-5 py-3.5 font-bold">Xe / Chi nhánh</th>
                    <th className="px-5 py-3.5 font-bold">Ngày hẹn</th>
                    <th className="px-5 py-3.5 font-bold">Loại</th>
                    <th className="px-5 py-3.5 font-bold">Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map((b, idx) => (
                    <tr
                      key={b._id}
                      className={`border-b border-[#E4E4E7] last:border-b-0 ${
                        idx % 2 === 0 ? 'bg-white' : 'bg-[#F8F9FA]'
                      }`}
                    >
                      <td className="px-5 py-4">
                        <div className="font-bold text-[#0A0A0A]">{b.fullName}</div>
                        <div className="text-xs text-zinc-500 mt-0.5">
                          {b.phone} {b.email ? `• ${b.email}` : ''}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-semibold text-[#18181B]">{b.carName}</div>
                        <div className="text-xs text-zinc-500 mt-0.5">{b.branchName}</div>
                      </td>
                      <td className="px-5 py-4 font-medium text-[#18181B]">{b.preferredDate}</td>
                      <td className="px-5 py-4">
                        <span className="px-2.5 py-1 rounded-md bg-[#F4F4F5] border border-[#E4E4E7] text-xs font-semibold text-[#18181B]">
                          {b.type === 'service' ? 'Bảo dưỡng' : 'Lái thử'}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <button
                          type="button"
                          onClick={() => handleToggleBookingStatus(b)}
                          className={`px-3 py-1.5 rounded-full text-xs font-bold transition shadow-sm ${
                            b.status === 'contacted'
                              ? 'bg-[#0A0A0A] text-white'
                              : 'bg-white text-[#18181B] border border-[#D4D4D8] hover:border-[#0A0A0A]'
                          }`}
                        >
                          {b.status === 'contacted' ? 'Đã liên hệ' : 'Chờ xử lý'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}

      {/* Tab 3: Quản lý bài viết Cẩm nang */}
      {activeTab === 'posts' && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
          <form
            onSubmit={handleCreatePost}
            className="lg:col-span-2 surface-3d p-6 rounded-2xl space-y-4"
          >
            <h2 className="font-extrabold text-lg text-[#0A0A0A] pb-3 border-b border-[#E4E4E7]">
              Đăng bài Cẩm nang mới
            </h2>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                Tiêu đề bài viết *
              </label>
              <input
                type="text"
                placeholder="Nhập tiêu đề bài viết..."
                value={postForm.title}
                onChange={(e) => setPostForm({ ...postForm, title: e.target.value })}
                required
                className="input-3d w-full px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                Mô tả ngắn (Excerpt)
              </label>
              <input
                type="text"
                placeholder="Tóm tắt nội dung bài viết..."
                value={postForm.excerpt}
                onChange={(e) => setPostForm({ ...postForm, excerpt: e.target.value })}
                className="input-3d w-full px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="space-y-2 p-3.5 rounded-xl bg-[#F8F9FA] border border-[#E4E4E7]">
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600">
                Ảnh bìa bài viết (Cloudinary / URL)
              </label>
              <input
                type="url"
                placeholder="URL ảnh bìa Cloudinary"
                value={postForm.coverImage}
                onChange={(e) => setPostForm({ ...postForm, coverImage: e.target.value })}
                className="input-3d w-full px-3.5 py-2 text-sm bg-white"
              />
              <input
                type="file"
                accept="image/*"
                onChange={handlePostImageUpload}
                disabled={uploading}
                className="block w-full text-xs text-zinc-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border file:border-[#D4D4D8] file:bg-white file:text-xs file:font-semibold file:text-[#0A0A0A] hover:file:bg-[#0A0A0A] hover:file:text-white transition"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                Nội dung bài viết (Markdown / Text) *
              </label>
              <textarea
                rows={5}
                placeholder="Soạn thảo nội dung chi tiết..."
                value={postForm.content}
                onChange={(e) => setPostForm({ ...postForm, content: e.target.value })}
                required
                className="input-3d w-full px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                Meta Title (SEO)
              </label>
              <input
                type="text"
                placeholder="Tiêu đề SEO..."
                value={postForm.metaTitle}
                onChange={(e) => setPostForm({ ...postForm, metaTitle: e.target.value })}
                className="input-3d w-full px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                Meta Description (SEO)
              </label>
              <input
                type="text"
                placeholder="Mô tả SEO..."
                value={postForm.metaDescription}
                onChange={(e) => setPostForm({ ...postForm, metaDescription: e.target.value })}
                className="input-3d w-full px-3.5 py-2.5 text-sm"
              />
            </div>

            <button type="submit" disabled={uploading} className="btn-primary w-full py-3">
              Đăng bài viết
            </button>
          </form>

          <div className="lg:col-span-3 space-y-3">
            {posts.map((post) => (
              <div
                key={post.slug}
                className="card-3d p-4 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="font-bold text-[#0A0A0A] truncate">{post.title}</div>
                  <div className="text-xs text-zinc-500 truncate mt-0.5">{post.slug}</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeletePost(post._id)}
                  className="px-3 py-1.5 text-xs font-semibold text-[#0A0A0A] bg-[#F4F4F5] border border-[#D4D4D8] rounded-lg hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A] transition shrink-0"
                >
                  Xóa
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'promotions' && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
          <form
            onSubmit={handleSavePromotion}
            className="lg:col-span-2 surface-3d p-6 rounded-2xl space-y-4"
          >
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E4E4E7]">
              <h2 className="font-extrabold text-lg text-[#0A0A0A]">
                {editingPromotionId ? 'Chỉnh sửa ưu đãi/dịch vụ' : 'Thêm ưu đãi/dịch vụ'}
              </h2>
              {editingPromotionId && (
                <button
                  type="button"
                  onClick={resetPromotionForm}
                  className="text-xs font-semibold text-zinc-600 hover:text-[#0A0A0A] underline"
                >
                  Hủy sửa
                </button>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                Tiêu đề *
              </label>
              <input
                type="text"
                value={promotionForm.title}
                onChange={(e) => setPromotionForm({ ...promotionForm, title: e.target.value })}
                required
                className="input-3d w-full px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                  Loại nội dung
                </label>
                <select
                  value={promotionForm.type}
                  onChange={(e) =>
                    setPromotionForm({ ...promotionForm, type: e.target.value as PromotionType })
                  }
                  className="input-3d w-full px-3 py-2.5 text-sm"
                >
                  <option value="promotion">Ưu đãi</option>
                  <option value="service">Dịch vụ</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                  Hạn áp dụng
                </label>
                <input
                  type="date"
                  value={promotionForm.validUntil}
                  onChange={(e) =>
                    setPromotionForm({ ...promotionForm, validUntil: e.target.value })
                  }
                  className="input-3d w-full px-3 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                Mô tả ngắn *
              </label>
              <textarea
                rows={2}
                value={promotionForm.summary}
                onChange={(e) => setPromotionForm({ ...promotionForm, summary: e.target.value })}
                required
                className="input-3d w-full px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 mb-1.5">
                Nội dung chi tiết *
              </label>
              <textarea
                rows={4}
                value={promotionForm.content}
                onChange={(e) => setPromotionForm({ ...promotionForm, content: e.target.value })}
                required
                className="input-3d w-full px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="space-y-2 p-3.5 rounded-xl bg-[#F8F9FA] border border-[#E4E4E7]">
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600">
                Ảnh đại diện (Cloudinary / URL) *
              </label>
              <input
                type="url"
                value={promotionForm.thumbnail}
                onChange={(e) =>
                  setPromotionForm({ ...promotionForm, thumbnail: e.target.value })
                }
                required
                className="input-3d w-full px-3.5 py-2 text-sm bg-white"
              />
              <input
                type="file"
                accept="image/*"
                onChange={handlePromotionImageUpload}
                disabled={uploading}
                className="block w-full text-xs text-zinc-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border file:border-[#D4D4D8] file:bg-white file:text-xs file:font-semibold file:text-[#0A0A0A] hover:file:bg-[#0A0A0A] hover:file:text-white transition"
              />
            </div>

            <label className="flex items-center gap-2.5 text-sm font-medium text-[#18181B] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={promotionForm.isActive}
                onChange={(e) =>
                  setPromotionForm({ ...promotionForm, isActive: e.target.checked })
                }
                className="w-4 h-4 accent-[#0A0A0A] rounded"
              />
              Hiển thị công khai
            </label>
            <button type="submit" disabled={uploading} className="btn-primary w-full py-3">
              {editingPromotionId ? 'Cập nhật nội dung' : 'Lưu ưu đãi/dịch vụ'}
            </button>
          </form>

          <div className="lg:col-span-3 space-y-3">
            {promotions.map((promotion) => (
              <div key={promotion._id || promotion.slug} className="card-3d p-4 flex gap-4">
                <img
                  src={promotion.thumbnail}
                  alt={promotion.title}
                  className="w-24 h-16 object-cover rounded-xl border border-[#E4E4E7] shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-[#0A0A0A] truncate">{promotion.title}</div>
                  <div className="text-xs text-zinc-500 mt-0.5">
                    {promotion.type === 'promotion' ? 'Ưu đãi' : 'Dịch vụ'}
                    {promotion.validUntil ? ` • Hạn: ${promotion.validUntil}` : ''}
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    <button
                      type="button"
                      onClick={() => handleStartEditPromotion(promotion)}
                      className="btn-secondary px-3 py-1.5 text-xs"
                      disabled={!promotion._id}
                    >
                      Sửa
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTogglePromotion(promotion)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                        promotion.isActive
                          ? 'bg-[#0A0A0A] text-white border-[#0A0A0A]'
                          : 'bg-white text-zinc-600 border-[#D4D4D8]'
                      }`}
                      disabled={!promotion._id}
                    >
                      {promotion.isActive ? 'Đang hiển thị' : 'Đã ẩn'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeletePromotion(promotion._id)}
                      className="px-3 py-1.5 text-xs font-semibold text-[#0A0A0A] bg-[#F4F4F5] border border-[#D4D4D8] rounded-lg hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A] transition"
                      disabled={!promotion._id}
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {promotions.length === 0 && (
              <p className="surface-3d rounded-2xl p-8 text-sm text-zinc-500 text-center">
                Chưa có ưu đãi hoặc dịch vụ nào.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
