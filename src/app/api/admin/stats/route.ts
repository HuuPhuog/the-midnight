import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { Role } from "@/generated/prisma";

export const GET = auth(async function GET(req) {
  if (req.auth?.user?.role !== Role.ADMIN) {
    return Response.json(
      { success: false, error: "Bạn không có quyền truy cập thông tin này" },
      { status: 401 }
    );
  }

  try {
    const todayStr = new Date().toISOString().split("T")[0]; // YYYY-MM-DD

    // 1. Tổng số đặt bàn hôm nay
    const reservationsTodayCount = await prisma.reservation.count({
      where: { date: todayStr },
    });

    // 2. Số đặt bàn đang chờ duyệt (tất cả các ngày)
    const pendingReservationsCount = await prisma.reservation.count({
      where: { status: "PENDING" },
    });

    // 3. Số món ăn trong thực đơn
    const menuItemsCount = await prisma.menuItem.count();

    // 4. Thống kê theo phân loại thực đơn
    const espressoCount = await prisma.menuItem.count({
      where: { category: "ESPRESSO" },
    });
    const coldBrewCount = await prisma.menuItem.count({
      where: { category: "COLD_BREW" },
    });
    const pastriesCount = await prisma.menuItem.count({
      where: { category: "PASTRIES" },
    });

    // 5. Số bài viết chia sẻ
    const blogsCount = await prisma.blog.count();

    // 6. Lượng khách dự kiến hôm nay (tổng số khách đặt bàn CONFIRMED hoặc PENDING)
    const expectedGuestsResult = await prisma.reservation.aggregate({
      where: {
        date: todayStr,
        status: { in: ["PENDING", "CONFIRMED"] },
      },
      _sum: {
        guestCount: true,
      },
    });
    const expectedGuests = expectedGuestsResult._sum.guestCount || 0;

    return Response.json({
      success: true,
      data: {
        reservationsTodayCount,
        pendingReservationsCount,
        menuItemsCount,
        menuItemsBreakdown: {
          espresso: espressoCount,
          coldBrew: coldBrewCount,
          pastries: pastriesCount,
        },
        blogsCount,
        expectedGuests,
        todayStr,
      },
    });
  } catch (error: any) {
    return Response.json(
      { success: false, error: error.message || "Lỗi hệ thống" },
      { status: 500 }
    );
  }
});
