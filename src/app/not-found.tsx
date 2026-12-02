import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto text-center py-24 px-4">
      <h1 className="text-4xl font-bold text-gray-900 mb-3">404</h1>
      <p className="text-gray-600 mb-6">
        Trang bạn tìm kiếm không tồn tại hoặc mẫu xe đã được gỡ bỏ.
      </p>
      <Link href="/" className="btn-primary">
        Về Trang Chủ
      </Link>
    </div>
  );
}
