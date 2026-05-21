import { type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { UpdateBlogSchema, zodErrorResponse } from "@/lib/schemas";

// GET /api/blogs/[id] - Lấy chi tiết một bài viết (hỗ trợ cả ID hoặc Slug)
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const post = await prisma.blog.findFirst({
      where: { OR: [{ id }, { slug: id }] },
      include: {
        author: { select: { id: true, name: true, email: true } },
      },
    });

    if (!post) {
      return Response.json(
        { success: false, error: "Không tìm thấy bài viết" },
        { status: 404 }
      );
    }

    return Response.json({ success: true, data: post });
  } catch (error: any) {
    return Response.json(
      { success: false, error: error.message || "Lỗi hệ thống" },
      { status: 500 }
    );
  }
}

// PUT /api/blogs/[id] - Cập nhật bài viết
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    // Zod validation (partial)
    const result = UpdateBlogSchema.safeParse(body);
    if (!result.success) {
      return zodErrorResponse(result.error);
    }

    const existing = await prisma.blog.findFirst({
      where: { OR: [{ id }, { slug: id }] },
    });

    if (!existing) {
      return Response.json(
        { success: false, error: "Không tìm thấy bài viết cần cập nhật" },
        { status: 404 }
      );
    }

    const { title, slug, excerpt, content, category, image, published } = result.data;

    // Kiểm tra slug trùng nếu đang cập nhật slug
    if (slug && slug !== existing.slug) {
      const slugConflict = await prisma.blog.findUnique({ where: { slug } });
      if (slugConflict) {
        return Response.json(
          { success: false, error: "Slug bài viết đã tồn tại. Hãy chọn slug khác." },
          { status: 409 }
        );
      }
    }

    const dataToUpdate: any = {};
    if (title !== undefined) dataToUpdate.title = title;
    if (slug !== undefined) dataToUpdate.slug = slug;
    if (excerpt !== undefined) dataToUpdate.excerpt = excerpt;
    if (content !== undefined) dataToUpdate.content = content;
    if (category !== undefined) dataToUpdate.category = category;
    if (image !== undefined) dataToUpdate.image = image;
    if (published !== undefined) dataToUpdate.published = published;

    const updated = await prisma.blog.update({
      where: { id: existing.id },
      data: dataToUpdate,
      include: {
        author: { select: { id: true, name: true, email: true } },
      },
    });

    return Response.json({ success: true, data: updated });
  } catch (error: any) {
    return Response.json(
      { success: false, error: error.message || "Lỗi hệ thống" },
      { status: 500 }
    );
  }
}

// DELETE /api/blogs/[id] - Xóa bài viết
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const existing = await prisma.blog.findFirst({
      where: { OR: [{ id }, { slug: id }] },
    });

    if (!existing) {
      return Response.json(
        { success: false, error: "Không tìm thấy bài viết cần xóa" },
        { status: 404 }
      );
    }

    await prisma.blog.delete({ where: { id: existing.id } });

    return Response.json({ success: true, message: "Đã xóa bài viết thành công" });
  } catch (error: any) {
    return Response.json(
      { success: false, error: error.message || "Lỗi hệ thống" },
      { status: 500 }
    );
  }
}
