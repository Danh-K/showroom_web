import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/auth';
import { slugify } from '@/lib/format';
import { createPost, getPosts } from '@/lib/mongodb';
import type { Post } from '@/types';


export async function GET() {
  const posts = await getPosts();
  return NextResponse.json({ posts });
}

export async function POST(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Chưa đăng nhập quản trị' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<Post>;
    if (!body.title || !body.content) {
      return NextResponse.json({ error: 'Thiếu tiêu đề hoặc nội dung bài viết' }, { status: 400 });
    }

    const post: Omit<Post, '_id'> = {
      title: body.title.trim(),
      slug: body.slug?.trim() || slugify(body.title),
      excerpt: body.excerpt?.trim() || body.content.slice(0, 160),
      content: body.content,
      coverImage:
        body.coverImage?.trim() ||
        'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1000&fit=crop&auto=format&q=80',
      metaTitle: body.metaTitle?.trim() || body.title.trim(),
      metaDescription: body.metaDescription?.trim() || body.excerpt?.trim() || body.title.trim(),
      publishedAt: new Date().toISOString(),
    };

    const created = await createPost(post);
    return NextResponse.json({ post: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Không thể tạo bài viết' },
      { status: 500 }
    );
  }
}
