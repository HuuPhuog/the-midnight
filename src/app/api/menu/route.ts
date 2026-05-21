import { type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { MenuCategory } from "@/generated/prisma";
import {
  CreateMenuItemSchema,
  zodErrorResponse,
} from "@/lib/schemas";
import { z } from "zod";

const categoryMap: Record<string, MenuCategory> = {
  espresso: MenuCategory.ESPRESSO,
  "cold-brew": MenuCategory.COLD_BREW,
  pastries: MenuCategory.PASTRIES,
};

// GET /api/menu - Lấy tất cả món trong thực đơn
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const category = searchParams.get("category");

    let whereClause = {};
    if (category && category !== "all" && categoryMap[category.toLowerCase()]) {
      whereClause = {
        category: categoryMap[category.toLowerCase()],
      };
    }

    const items = await prisma.menuItem.findMany({
      where: whereClause,
      orderBy: { createdAt: "desc" },
    });

    return Response.json({ success: true, data: items, total: items.length });
  } catch (error: any) {
    return Response.json(
      { success: false, error: error.message || "Lỗi hệ thống" },
      { status: 500 }
    );
  }
}

// POST /api/menu - Thêm món mới vào thực đơn
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Zod validation
    const result = CreateMenuItemSchema.safeParse(body);
    if (!result.success) {
      return zodErrorResponse(result.error);
    }

    const { title, description, price, category, tag, image, isAvailable } = result.data;

    const mappedCategory = categoryMap[category];
    if (!mappedCategory) {
      return Response.json(
        { success: false, error: `Danh mục không hợp lệ: ${category}` },
        { status: 400 }
      );
    }

    const newItem = await prisma.menuItem.create({
      data: {
        title,
        description,
        price,
        category: mappedCategory,
        tag: tag ?? "",
        image: image ?? "",
        isAvailable: isAvailable ?? true,
      },
    });

    return Response.json({ success: true, data: newItem }, { status: 201 });
  } catch (error: any) {
    return Response.json(
      { success: false, error: error.message || "Lỗi hệ thống" },
      { status: 500 }
    );
  }
}
