import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import prisma from '@/lib/prisma';
import { isAuthenticatedAdmin } from '@/lib/auth';

function normalizeImages(images, image) {
  const list = Array.isArray(images)
    ? images.map((u) => (typeof u === 'string' ? u.trim() : '')).filter(Boolean)
    : [];
  if (list.length === 0 && typeof image === 'string' && image.trim()) {
    list.push(image.trim());
  }
  return list;
}

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const projectId = parseInt(id, 10);
    const whereClause = isNaN(projectId) ? { slug: id } : { id: projectId };

    const project = await prisma.project.findUnique({ where: whereClause });

    if (!project) {
      return NextResponse.json({ success: false, error: 'Project not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, project });
  } catch (error) {
    console.error('Fetch project error:', error);
    return NextResponse.json({ success: false, error: 'Failed to fetch project' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const isAuth = await isAuthenticatedAdmin();
    if (!isAuth) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const projectId = parseInt(id, 10);
    const whereClause = isNaN(projectId) ? { slug: id } : { id: projectId };

    const body = await request.json();
    const {
      title,
      slug,
      cardDescription,
      description,
      image,
      images,
      previewLink,
      githubLink,
      category,
      technologies,
      problems,
      featured,
      order,
    } = body;

    const dataToUpdate = {};
    if (title !== undefined) dataToUpdate.title = title;
    if (slug !== undefined) dataToUpdate.slug = slug;
    if (cardDescription !== undefined) dataToUpdate.cardDescription = cardDescription;
    if (description !== undefined) dataToUpdate.description = description;

    if (images !== undefined || image !== undefined) {
      const normalizedImages = normalizeImages(images, image);
      dataToUpdate.images = normalizedImages;
      dataToUpdate.image = normalizedImages[0] || null;
    }

    if (previewLink !== undefined) dataToUpdate.previewLink = previewLink || null;
    if (githubLink !== undefined) dataToUpdate.githubLink = githubLink || null;
    if (category !== undefined) dataToUpdate.category = category;

    if (technologies !== undefined) {
      dataToUpdate.technologies = Array.isArray(technologies)
        ? technologies
        : (technologies || '').split(',').map((t) => t.trim()).filter(Boolean);
    }

    if (problems !== undefined) {
      dataToUpdate.problems = Array.isArray(problems)
        ? problems
        : (problems || '').split('\n').map((p) => p.trim()).filter(Boolean);
    }

    if (featured !== undefined) dataToUpdate.featured = Boolean(featured);
    if (order !== undefined) {
      dataToUpdate.order = isNaN(parseInt(order, 10)) ? 0 : parseInt(order, 10);
    }

    const project = await prisma.project.update({
      where: whereClause,
      data: dataToUpdate,
    });

    try {
      revalidatePath('/', 'page');
      revalidatePath('/projects', 'page');
      revalidatePath('/admin/projects', 'page');
      revalidatePath('/admin/dashboard', 'page');
      if (project.slug) revalidatePath(`/projects/${project.slug}`, 'page');
    } catch (e) {
      console.warn('Revalidation notice:', e);
    }

    return NextResponse.json({ success: true, project });
  } catch (error) {
    console.error('Update project error:', error);
    return NextResponse.json({ success: false, error: error.message || 'Failed to update project' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const isAuth = await isAuthenticatedAdmin();
    if (!isAuth) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    const projectId = parseInt(id, 10);
    const whereClause = isNaN(projectId) ? { slug: id } : { id: projectId };

    await prisma.project.delete({ where: whereClause });

    try {
      revalidatePath('/', 'page');
      revalidatePath('/projects', 'page');
      revalidatePath('/admin/projects', 'page');
      revalidatePath('/admin/dashboard', 'page');
    } catch (e) {
      console.warn('Revalidation notice:', e);
    }

    return NextResponse.json({ success: true, message: 'Project deleted successfully' });
  } catch (error) {
    console.error('Delete project error:', error);
    return NextResponse.json({ success: false, error: error.message || 'Failed to delete project' }, { status: 500 });
  }
}
