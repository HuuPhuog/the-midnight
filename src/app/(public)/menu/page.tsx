// Server Component — fetch Prisma trực tiếp, không qua API
// ISR: revalidate mỗi 60 giây khi admin cập nhật thực đơn

import { prisma } from "@/lib/prisma";
import { MenuGrid } from "@/components/menu-grid";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thực Đơn Đêm — Midnight Brew",
  description:
    "Mỗi đồ uống và món bánh đều được tuyển chọn kỹ lưỡng để mang lại hương vị nhẹ nhàng, thư giãn nhất cho buổi tối của bạn.",
  openGraph: {
    title: "Thực Đơn — Midnight Brew",
    description: "Espresso, Cold Brew và Bánh ngọt phong cách Nhật Bản.",
  },
};

export const revalidate = 60;

export default async function MenuPage() {
  const menuItems = await prisma.menuItem.findMany({
    where: { isAvailable: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="relative min-h-screen px-4 py-20 sm:px-6 lg:px-8">
      {/* Background ambient spots */}
      <div className="absolute top-20 right-10 -z-10 h-72 w-72 rounded-full bg-primary/5 blur-[100px]" />

      <div className="mx-auto max-w-7xl">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="font-serif text-4xl font-light tracking-wide sm:text-5xl">
            Thực Đơn Đêm
          </h1>
          <p className="text-muted-foreground font-light mt-4">
            Mỗi đồ uống và món bánh đều được tuyển chọn kỹ lưỡng để mang lại hương vị nhẹ nhàng,
            thư giãn nhất cho một buổi tối tĩnh lặng.
          </p>
        </div>

        {/* Client Component handles filtering + animation */}
        <MenuGrid items={menuItems} />
      </div>
    </div>
  );
}
