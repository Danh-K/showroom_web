import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BUSINESS_INFO } from '@/lib/business';
import { optimizeCloudinaryUrl } from '@/lib/format';
import { getPostBySlug } from '@/lib/mongodb';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    return { title: `Không tìm thấy bài viết | ${BUSINESS_INFO.brandName}` };
  }

  return {
    title: post.metaTitle || `${post.title} | ${BUSINESS_INFO.brandName}`,
    description: post.metaDescription || post.excerpt,
    openGraph: {
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt,
      images: [post.coverImage],
    },
  };
}

export default async function CamNangDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-3xl mx-auto px-4 py-10 space-y-6">
      <nav className="text-sm text-gray-500 flex items-center gap-2">
        <Link href="/" className="hover:text-gray-900">
          Trang chủ
        </Link>
        <span>/</span>
        <Link href="/cam-nang" className="hover:text-gray-900">
          Cẩm nang
        </Link>
      </nav>

      <header className="space-y-3">
        <h1 className="text-3xl font-bold text-gray-900 leading-tight">{post.title}</h1>
        <p className="text-sm text-gray-500">
          Đăng ngày {new Date(post.publishedAt).toLocaleDateString('vi-VN')}
        </p>
      </header>

      <img
        src={optimizeCloudinaryUrl(post.coverImage, 1200)}
        alt={post.title}
        className="w-full h-72 md:h-96 object-cover rounded-2xl"
      />

      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 whitespace-pre-line text-gray-800 leading-relaxed">
        {post.content}
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/lai-thu" className="btn-primary">
          Đặt lịch lái thử ngay
        </Link>
        <Link href="/cam-nang" className="btn-secondary">
          ← Quay lại danh sách bài viết
        </Link>
      </div>
    </article>
  );
}
