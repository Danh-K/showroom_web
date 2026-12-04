import Link from 'next/link';
import BookingForm from '@/components/BookingForm';
import CarShowcaseCarousel from '@/components/CarShowcaseCarousel';
import PromotionsSection from '@/components/PromotionsSection';
import { optimizeCloudinaryUrl } from '@/lib/format';
import { getActivePromotions, getBranches, getCars, getPosts } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [cars, branches, posts, promotions] = await Promise.all([
    getCars(),
    getBranches(),
    getPosts(),
    getActivePromotions(),
  ]);

  return (
    <div className="bg-[#F8F9FA]">
      {/* 1. Hero Banner */}
      <section className="hero-filter-section">
        <video autoPlay muted loop playsInline className="hero-background">
          <source src="/wallpaper.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay" />

        <div className="hero-content">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 border border-white/25 text-zinc-100 text-xs md:text-sm font-semibold uppercase tracking-widest mb-5 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.3)]">
            Showroom VinFast Phan Thịnh
          </span>
          <h1>Tìm Chiếc Xe Mơ Ước Của Bạn</h1>
          <p className="max-w-2xl mx-auto">
            Trải nghiệm các dòng xe cá nhân và xe dịch vụ thế hệ mới với giá niêm yết minh bạch,
            bảo hành chuẩn hãng và dịch vụ lái thử tận nơi.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-8">
            <Link
              href="/lai-thu"
              className="px-7 py-3.5 rounded-xl bg-white hover:bg-zinc-100 text-[#0A0A0A] font-bold text-base transition-all duration-200 border border-white shadow-[0_6px_20px_rgba(0,0,0,0.45),inset_0_1px_0_#ffffff] hover:-translate-y-0.5"
            >
              Đặt lịch lái thử
            </Link>
            <a
              href="#car-showcase"
              className="px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold text-base backdrop-blur-md transition-all duration-200 shadow-[0_6px_20px_rgba(0,0,0,0.3)] hover:-translate-y-0.5"
            >
              Khám phá các dòng xe
            </a>
          </div>
        </div>
      </section>

      {/* 2. Trình chiếu mẫu xe tương tác */}
      <CarShowcaseCarousel cars={cars} />

      <PromotionsSection promotions={promotions} />

      {/* 4. Tin tức Cẩm nang nổi bật */}
      <section className="py-16 md:py-20 bg-white border-b border-[#E4E4E7]">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                Kiến thức &amp; Kinh nghiệm
              </span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-[#0A0A0A] mt-1 tracking-tight">
                Tin Tức Cẩm Nang Nổi Bật
              </h2>
            </div>
            <Link
              href="/cam-nang"
              className="text-sm font-semibold text-[#0A0A0A] hover:text-zinc-600 underline underline-offset-4 transition"
            >
              Xem tất cả cẩm nang →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                href={`/cam-nang/${post.slug}`}
                className="group card-3d overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-zinc-100">
                  <img
                    src={optimizeCloudinaryUrl(post.coverImage, 800)}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="text-xs font-medium text-zinc-500 mb-2">
                    {new Date(post.publishedAt).toLocaleDateString('vi-VN')}
                  </div>
                  <h3 className="font-bold text-[#0A0A0A] text-base mb-2 group-hover:underline underline-offset-4 transition">
                    {post.title}
                  </h3>
                  <p className="text-sm text-zinc-600 line-clamp-2 flex-1">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Form Đặt lịch lái thử nhanh */}
      <section className="py-16 md:py-20 bg-[#F8F9FA]">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[#0A0A0A] tracking-tight">
              Đăng Ký Trải Nghiệm Lái Thử Miễn Phí
            </h2>
            <p className="text-zinc-600 text-sm mt-2">
              Để lại thông tin để chuyên viên tư vấn sắp xếp xe và lịch hẹn thuận tiện nhất cho bạn.
            </p>
          </div>
          <BookingForm
            cars={cars}
            branches={branches}
            defaultType="test-drive"
            title="Đặt Lịch Lái Thử Nhanh"
          />
        </div>
      </section>
    </div>
  );
}
