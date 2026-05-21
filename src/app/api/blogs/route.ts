import { type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { CreateBlogSchema, zodErrorResponse } from "@/lib/schemas";

// GET /api/blogs - Lấy tất cả bài viết
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const publishedOnly = searchParams.get("published");

    const whereClause: any = {};
    if (publishedOnly === "true") {
      whereClause.published = true;
    }

    const posts = await prisma.blog.findMany({
      where: whereClause,
      include: {
        author: {
          select: { id: true, name: true, email: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return Response.json({ success: true, data: posts, total: posts.length });
  } catch (error: any) {
    return Response.json(
      { success: false, error: error.message || "Lỗi hệ thống" },
      { status: 500 }
    );
  }
}

// POST /api/blogs - Tạo bài viết mới
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Zod validation
    const result = CreateBlogSchema.safeParse(body);
    if (!result.success) {
      return zodErrorResponse(result.error);
    }

    const { title, slug, excerpt, content, category, image, published } = result.data;

    // Kiểm tra slug trùng
    const existing = await prisma.blog.findUnique({ where: { slug } });
    if (existing) {
      return Response.json(
        { success: false, error: "Slug bài viết đã tồn tại. Hãy chọn slug khác." },
        { status: 409 }
      );
    }

    // Lấy tác giả mặc định là Admin
    let admin = await prisma.user.findFirst({ where: { role: "ADMIN" } });
    if (!admin) admin = await prisma.user.findFirst();

    if (!admin) {
      return Response.json(
        { success: false, error: "Không tìm thấy tài khoản tác giả hợp lệ trong hệ thống." },
        { status: 500 }
      );
    }

    const newPost = await prisma.blog.create({
      data: {
        title,
        slug,
        excerpt: excerpt ?? "",
        content,
        category,
        image: image ?? "",
        published: published ?? false,
        authorId: admin.id,
      },
    });

    return Response.json({ success: true, data: newPost }, { status: 201 });
  } catch (error: any) {
    return Response.json(
      { success: false, error: error.message || "Lỗi hệ thống" },
      { status: 500 }
    );
  }
}
