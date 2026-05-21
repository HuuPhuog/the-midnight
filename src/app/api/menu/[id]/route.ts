import { type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { MenuCategory } from "@/generated/prisma";
import { UpdateMenuItemSchema, zodErrorResponse } from "@/lib/schemas";

const categoryMap: Record<string, MenuCategory> = {
  espresso: MenuCategory.ESPRESSO,
  "cold-brew": MenuCategory.COLD_BREW,
  pastries: MenuCategory.PASTRIES,
};

// GET /api/menu/[id] - Lấy chi tiết một món
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const item = await prisma.menuItem.findUnique({ where: { id } });

    if (!item) {
      return Response.json(
        { success: false, error: "Không tìm thấy món trong thực đơn" },
        { status: 404 }
      );
    }

    return Response.json({ success: true, data: item });
  } catch (error: any) {
    return Response.json(
      { success: false, error: error.message || "Lỗi hệ thống" },
      { status: 500 }
    );
  }
}

// PUT /api/menu/[id] - Cập nhật thông tin món
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    // Zod validation (partial — chỉ validate các field được gửi lên)
    const result = UpdateMenuItemSchema.safeParse(body);
    if (!result.success) {
      return zodErrorResponse(result.error);
    }

    const existing = await prisma.menuItem.findUnique({ where: { id } });
    if (!existing) {
      return Response.json(
        { success: false, error: "Không tìm thấy món cần cập nhật" },
        { status: 404 }
      );
    }

    const { title, description, price, category, tag, image, isAvailable } = result.data;

    const dataToUpdate: any = {};
    if (title !== undefined) dataToUpdate.title = title;
    if (description !== undefined) dataToUpdate.description = description;
    if (price !== undefined) dataToUpdate.price = price;
    if (tag !== undefined) dataToUpdate.tag = tag;
    if (image !== undefined) dataToUpdate.image = image;
    if (isAvailable !== undefined) dataToUpdate.isAvailable = isAvailable;

    if (category !== undefined) {
      const mappedCategory = categoryMap[category];
      if (!mappedCategory) {
        return Response.json(
          { success: false, error: `Danh mục không hợp lệ: ${category}` },
          { status: 400 }
        );
      }
      dataToUpdate.category = mappedCategory;
    }

    const updated = await prisma.menuItem.update({
      where: { id },
      data: dataToUpdate,
    });

    return Response.json({ success: true, data: updated });
  } catch (error: any) {
    return Response.json(
      { success: false, error: error.message || "Lỗi hệ thống" },
      { status: 500 }
    );
  }
}

// DELETE /api/menu/[id] - Xóa một món
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const existing = await prisma.menuItem.findUnique({ where: { id } });
    if (!existing) {
      return Response.json(
        { success: false, error: "Không tìm thấy món cần xóa" },
        { status: 404 }
      );
    }

    await prisma.menuItem.delete({ where: { id } });

    return Response.json({ success: true, message: "Đã xóa món thành công" });
  } catch (error: any) {
    return Response.json(
      { success: false, error: error.message || "Lỗi hệ thống" },
      { status: 500 }
    );
  }
}
