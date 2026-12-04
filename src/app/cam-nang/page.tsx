import type { Metadata } from 'next';
import Link from 'next/link';
import { optimizeCloudinaryUrl } from '@/lib/format';
import { getPosts } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Cẩm Nang Mua Xe & Bảo Dưỡng | VinFast OTC Hóc Môn',
  description: 'Chia sẻ kinh nghiệm chọn mua ô tô, tính giá lăn bánh, đánh giá xe và mẹo sử dụng xe bền bỉ.',
};

export default async function CamNangPage() {
  const posts = await getPosts();

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">Cẩm Nang Tư Vấn Ô Tô</h1>
        <p className="text-gray-600 mt-1">
          Kiến thức thực tế giúp bạn chọn đúng mẫu xe và tối ưu chi phí sở hữu.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/cam-nang/${post.slug}`}
            className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
          >
            <img
              src={optimizeCloudinaryUrl(post.coverImage, 800)}
              alt={post.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-5 flex-1 flex flex-col">
              <div className="text-xs text-gray-500 mb-2">
                {new Date(post.publishedAt).toLocaleDateString('vi-VN')}
              </div>
              <h2 className="font-bold text-gray-900 text-lg mb-2">{post.title}</h2>
              <p className="text-sm text-gray-600 line-clamp-3 flex-1">{post.excerpt}</p>
              <span className="mt-4 text-sm font-semibold text-zinc-900">Đọc tiếp →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
