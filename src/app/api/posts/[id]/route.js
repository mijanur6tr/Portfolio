import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import prisma from '@/lib/prisma';
import { isAuthenticatedAdmin } from '@/lib/auth';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const postId = parseInt(id, 10);
    const whereClause = isNaN(postId) ? { slug: id } : { id: postId };

    const post = await prisma.post.findUnique({ where: whereClause });

    if (!post) {
      return NextResponse.json({ success: false, error: 'Post not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, post });
  } catch (error) {
    console.error('Fetch post error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch post' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const isAuth = await isAuthenticatedAdmin();
    if (!isAuth) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const postId = parseInt(id, 10);
    const whereClause = isNaN(postId) ? { slug: id } : { id: postId };

    const body = await request.json();
    const { title, slug, excerpt, content, coverImage, category, tags, readTime, published, featured } = body;

    const dataToUpdate = {};
    if (title !== undefined) dataToUpdate.title = title;
    if (slug !== undefined) dataToUpdate.slug = slug;
    if (excerpt !== undefined) dataToUpdate.excerpt = excerpt;
    if (content !== undefined) dataToUpdate.content = content;
    if (coverImage !== undefined) dataToUpdate.coverImage = coverImage || null;
    if (category !== undefined) dataToUpdate.category = category;

    if (tags !== undefined) {
      dataToUpdate.tags = Array.isArray(tags)
        ? tags
        : (tags || '').split(',').map((t) => t.trim()).filter(Boolean);
    }

    if (readTime !== undefined) dataToUpdate.readTime = readTime;
    if (published !== undefined) dataToUpdate.published = Boolean(published);
    if (featured !== undefined) dataToUpdate.featured = Boolean(featured);

    const post = await prisma.post.update({
      where: whereClause,
      data: dataToUpdate,
    });

    // Revalidate affected pages
    try {
      revalidatePath('/', 'page');
      revalidatePath('/blog', 'page');
      revalidatePath('/admin/posts', 'page');
      revalidatePath('/admin/dashboard', 'page');
      if (post.slug) revalidatePath(`/blog/${post.slug}`, 'page');
    } catch (e) {
      console.warn('Revalidation notice:', e);
    }

    return NextResponse.json({ success: true, post });
  } catch (error) {
    console.error('Update post error:', error);
    return NextResponse.json({ success: false, error: error.message || 'Failed to update post' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const isAuth = await isAuthenticatedAdmin();
    if (!isAuth) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const postId = parseInt(id, 10);
    const whereClause = isNaN(postId) ? { slug: id } : { id: postId };

    await prisma.post.delete({ where: whereClause });

    // Revalidate affected pages
    try {
      revalidatePath('/', 'page');
      revalidatePath('/blog', 'page');
      revalidatePath('/admin/posts', 'page');
      revalidatePath('/admin/dashboard', 'page');
    } catch (e) {
      console.warn('Revalidation notice:', e);
    }

    return NextResponse.json({ success: true, message: 'Post deleted successfully' });
  } catch (error) {
    console.error('Delete post error:', error);
    return NextResponse.json({ success: false, error: error.message || 'Failed to delete post' }, { status: 500 });
  }
}
