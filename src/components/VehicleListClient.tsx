'use client';

import { useMemo, useState } from 'react';
import VehicleCard from '@/components/VehicleCard';
import type { Car } from '@/types';

interface VehicleListClientProps {
  cars: Car[];
  showHero?: boolean;
}

export default function VehicleListClient({ cars, showHero = true }: VehicleListClientProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [maxPriceMillions, setMaxPriceMillions] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc'>('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 6;

  const categories = useMemo(
    () => Array.from(new Set(cars.map((c) => c.category))).sort(),
    [cars]
  );

  const filteredCars = useMemo(() => {
    const filtered = cars.filter((car) => {
      const matchesSearch =
        searchTerm.trim() === '' ||
        `${car.name} ${car.category} ${car.specs.engine}`
          .toLowerCase()
          .includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === '' || car.category === selectedCategory;

      const maxVnd = maxPriceMillions ? Number(maxPriceMillions) * 1_000_000 : null;
      const matchesPrice = !maxVnd || car.price <= maxVnd;

      return matchesSearch && matchesCategory && matchesPrice;
    });

    if (sortBy === 'price-asc') {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...filtered].sort((a, b) => b.price - a.price);
    }
    return [...filtered].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [cars, searchTerm, selectedCategory, maxPriceMillions, sortBy]);

  const featuredCars = useMemo(() => cars.filter((c) => c.isFeatured).slice(0, 3), [cars]);
  const totalPages = Math.max(1, Math.ceil(filteredCars.length / perPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedCars = filteredCars.slice((safePage - 1) * perPage, safePage * perPage);

  return (
    <>
      {showHero && (
        <section className="hero-filter-section">
          <video autoPlay muted loop playsInline className="hero-background">
            <source src="/wallpaper.mp4" type="video/mp4" />
          </video>
          <div className="hero-overlay" />

          <div className="hero-content">
            <h1>Tìm Chiếc Xe Mơ Ước Của Bạn</h1>
            <p>Showroom ô tô chính hãng - Giá niêm yết minh bạch, hỗ trợ lái thử tận nơi</p>

            <div className="filter-controls">
              <input
                type="text"
                placeholder="Tìm tên xe, động cơ..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="search-input"
              />

              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setCurrentPage(1);
                }}
                className="filter-select"
              >
                <option value="">Tất cả phân khúc</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <input
                type="number"
                placeholder="Giá tối đa (triệu VNĐ)"
                value={maxPriceMillions}
                onChange={(e) => {
                  setMaxPriceMillions(e.target.value);
                  setCurrentPage(1);
                }}
                className="price-input !w-48"
              />
            </div>
          </div>
        </section>
      )}

      {showHero && featuredCars.length > 0 && (
        <section className="latest-updates-section">
          <div className="section-header">
            <h2>Mẫu Xe Nổi Bật</h2>
          </div>
          <div className="vehicles-grid">
            {featuredCars.map((car) => (
              <VehicleCard key={`featured-${car.slug}`} car={car} />
            ))}
          </div>
        </section>
      )}

      <section className="vehicle-list !px-0">
        <div className="section-header flex-wrap gap-3">
          <h2>{showHero ? 'Danh Sách Xe Đang Bán' : 'Tất Cả Mẫu Xe'}</h2>
          <div className="view-controls">
            <span className="results-count">{filteredCars.length} mẫu xe</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="sort-select"
            >
              <option value="newest">Mới nhất</option>
              <option value="price-asc">Giá: Thấp đến Cao</option>
              <option value="price-desc">Giá: Cao đến Thấp</option>
            </select>
          </div>
        </div>

        {!showHero && (
          <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-4 surface-3d p-5 rounded-2xl">
            <input
              type="text"
              placeholder="Tìm tên xe, động cơ..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="input-3d px-3.5 py-2.5 text-sm"
            />
            <select
              value={selectedCategory}
              onChange={(e) => {
                setSelectedCategory(e.target.value);
                setCurrentPage(1);
              }}
              className="input-3d px-3.5 py-2.5 text-sm"
            >
              <option value="">Tất cả phân khúc</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Ngân sách tối đa (triệu VNĐ)"
              value={maxPriceMillions}
              onChange={(e) => {
                setMaxPriceMillions(e.target.value);
                setCurrentPage(1);
              }}
              className="input-3d px-3.5 py-2.5 text-sm"
            />
          </div>
        )}

        {paginatedCars.length === 0 ? (
          <div className="no-results">
            <h3>Không tìm thấy mẫu xe phù hợp</h3>
            <p>Vui lòng thử điều chỉnh từ khóa hoặc khoảng ngân sách khác.</p>
          </div>
        ) : (
          <div className="vehicles-grid">
            {paginatedCars.map((car) => (
              <VehicleCard key={car.slug} car={car} />
            ))}
          </div>
        )}

        <div className="pagination">
          <button
            type="button"
            className="page-btn"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={safePage === 1}
          >
            ← Trước
          </button>
          <span className="page-info">
            Trang {safePage} / {totalPages}
          </span>
          <button
            type="button"
            className="page-btn"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={safePage === totalPages}
          >
            Sau →
          </button>
        </div>
      </section>
    </>
  );
}
