import prisma from '@/lib/prisma';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import PostForm from '@/components/admin/PostForm';

export const revalidate = 0;

export default async function EditPostPage({ params }) {
  const { id } = await params;
  const postId = parseInt(id, 10);

  // Allow lookup by numeric ID or by slug
  const post = isNaN(postId)
    ? await prisma.post.findUnique({ where: { slug: id } })
    : await prisma.post.findUnique({ where: { id: postId } });

  if (!post) {
    return (
      <div className="space-y-6 max-w-2xl py-12">
        <div className="p-6 rounded-xl bg-[#11101e] border border-neutral-800 text-center space-y-4">
          <h2 className="text-xl font-bold text-white">Article Not Found</h2>
          <p className="text-xs text-neutral-400 font-mono">
            Could not find an article matching identifier "{id}".
          </p>
          <div>
            <Link
              href="/admin/posts"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-neutral-800 text-neutral-200 text-xs font-mono hover:bg-neutral-700 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Articles List</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-neutral-800">
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Edit Article</h1>
        <p className="text-xs text-neutral-400 font-mono mt-1">
          Modify content, slug, tags, or cover image for "{post.title}"
        </p>
      </div>

      <PostForm initialData={post} isEditing />
    </div>
  );
}
