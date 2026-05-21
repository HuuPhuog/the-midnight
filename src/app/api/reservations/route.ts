import { type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { CreateReservationSchema, zodErrorResponse } from "@/lib/schemas";
import { sendReservationCreatedEmails } from "@/lib/email";

// GET /api/reservations - Lấy tất cả đặt bàn
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get("status");

    const whereClause: any = {};
    if (status && status !== "ALL") {
      const upperStatus = status.toUpperCase();
      const validStatuses = ["PENDING", "CONFIRMED", "CANCELLED"];
      if (validStatuses.includes(upperStatus)) {
        whereClause.status = upperStatus;
      }
    }

    const items = await prisma.reservation.findMany({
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

// POST /api/reservations - Tạo đặt bàn mới
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Zod validation
    const result = CreateReservationSchema.safeParse(body);
    if (!result.success) {
      return zodErrorResponse(result.error);
    }

    const { name, email, phone, date, timeSlot, guestCount, note, userId } = result.data;

    const newReservation = await prisma.reservation.create({
      data: {
        name,
        email,
        phone,
        date,
        timeSlot,
        guestCount: guestCount ?? 2,
        note: note ?? "",
        status: "PENDING",
        userId: userId ?? null,
      },
    });

    // Gửi email xác nhận cho khách + thông báo admin
    // Dùng void để không await — không block response, lỗi email không crash API
    void sendReservationCreatedEmails({
      id: newReservation.id,
      name,
      email,
      phone,
      date,
      timeSlot,
      guestCount: guestCount ?? 2,
      note: note ?? "",
    });

    return Response.json({ success: true, data: newReservation }, { status: 201 });
  } catch (error: any) {
    return Response.json(
      { success: false, error: error.message || "Lỗi hệ thống" },
      { status: 500 }
    );
  }
}
