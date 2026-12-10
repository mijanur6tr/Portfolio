import prisma from '@/lib/prisma';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import ProjectForm from '@/components/admin/ProjectForm';

export const revalidate = 0;

export default async function EditProjectPage({ params }) {
  const { id } = await params;
  const projectId = parseInt(id, 10);

  // Allow lookup by numeric ID or by slug
  const project = isNaN(projectId)
    ? await prisma.project.findUnique({ where: { slug: id } })
    : await prisma.project.findUnique({ where: { id: projectId } });

  if (!project) {
    return (
      <div className="space-y-6 max-w-2xl py-12">
        <div className="p-6 rounded-xl bg-[#11101e] border border-neutral-800 text-center space-y-4">
          <h2 className="text-xl font-bold text-white">Project Not Found</h2>
          <p className="text-xs text-neutral-400 font-mono">
            Could not find a project matching identifier "{id}".
          </p>
          <div>
            <Link
              href="/admin/projects"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-neutral-800 text-neutral-200 text-xs font-mono hover:bg-neutral-700 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Projects List</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-neutral-800">
        <h1 className="text-2xl font-extrabold text-white tracking-tight">Edit Project</h1>
        <p className="text-xs text-neutral-400 font-mono mt-1">
          Update details, links, or cover image for "{project.title}"
        </p>
      </div>

      <ProjectForm initialData={project} isEditing />
    </div>
  );
}
