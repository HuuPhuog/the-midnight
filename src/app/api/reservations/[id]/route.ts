import { type NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { UpdateReservationStatusSchema, zodErrorResponse } from "@/lib/schemas";
import { sendReservationStatusEmail } from "@/lib/email";

// GET /api/reservations/[id] - Lấy chi tiết một đặt bàn
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const reservation = await prisma.reservation.findUnique({ where: { id } });

    if (!reservation) {
      return Response.json(
        { success: false, error: "Không tìm thấy yêu cầu đặt bàn" },
        { status: 404 }
      );
    }

    return Response.json({ success: true, data: reservation });
  } catch (error: any) {
    return Response.json(
      { success: false, error: error.message || "Lỗi hệ thống" },
      { status: 500 }
    );
  }
}

// PATCH /api/reservations/[id] - Cập nhật trạng thái đặt bàn
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    // Zod validation
    const result = UpdateReservationStatusSchema.safeParse(body);
    if (!result.success) {
      return zodErrorResponse(result.error);
    }

    const { status } = result.data;

    const existing = await prisma.reservation.findUnique({ where: { id } });
    if (!existing) {
      return Response.json(
        { success: false, error: "Không tìm thấy yêu cầu đặt bàn cần cập nhật" },
        { status: 404 }
      );
    }

    const updated = await prisma.reservation.update({
      where: { id },
      data: { status },
    });

    // Gửi email cập nhật trạng thái cho khách khi CONFIRMED hoặc CANCELLED
    if (status === "CONFIRMED" || status === "CANCELLED") {
      void sendReservationStatusEmail(
        {
          id: updated.id,
          name: updated.name,
          email: updated.email,
          phone: updated.phone,
          date: updated.date,
          timeSlot: updated.timeSlot,
          guestCount: updated.guestCount,
          note: updated.note,
        },
        status
      );
    }

    return Response.json({ success: true, data: updated });
  } catch (error: any) {
    return Response.json(
      { success: false, error: error.message || "Lỗi hệ thống" },
      { status: 500 }
    );
  }
}

// DELETE /api/reservations/[id] - Xóa một đặt bàn
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const existing = await prisma.reservation.findUnique({ where: { id } });
    if (!existing) {
      return Response.json(
        { success: false, error: "Không tìm thấy yêu cầu đặt bàn cần xóa" },
        { status: 404 }
      );
    }

    await prisma.reservation.delete({ where: { id } });

    return Response.json({ success: true, message: "Đã xóa yêu cầu đặt bàn thành công" });
  } catch (error: any) {
    return Response.json(
      { success: false, error: error.message || "Lỗi hệ thống" },
      { status: 500 }
    );
  }
}
