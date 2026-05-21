"use server";

/**
 * src/app/actions/reservation.ts
 * Server Action: Tạo đặt bàn mới.
 * - Chạy trên server → không lộ API endpoint ra client
 * - Tự động revalidate cache trang /reservation sau khi submit
 * - Trả về typed result thay vì throw exception
 */

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { CreateReservationSchema } from "@/lib/schemas";
import { sendReservationCreatedEmails } from "@/lib/email";

export type ActionResult =
  | { success: true; reservationId: string }
  | { success: false; error: string; fieldErrors?: { field: string; message: string }[] };

export async function createReservationAction(
  formData: FormData
): Promise<ActionResult> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    date: formData.get("date"),
    timeSlot: formData.get("timeSlot"),
    guestCount: Number(formData.get("guestCount")) || 2,
    note: formData.get("note") || "",
  };

  // Validate với Zod schema
  const result = CreateReservationSchema.safeParse(raw);
  if (!result.success) {
    const fieldErrors = result.error.issues.map((e) => ({
      field: e.path.join("."),
      message: e.message,
    }));
    return {
      success: false,
      error: "Dữ liệu không hợp lệ. Vui lòng kiểm tra lại.",
      fieldErrors,
    };
  }

  const { name, email, phone, date, timeSlot, guestCount, note } = result.data;

  try {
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
      },
    });

    // Gửi email bất đồng bộ (không block)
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

    // Revalidate để trang reservation load lại data mới nhất
    revalidatePath("/reservation");

    return { success: true, reservationId: newReservation.id };
  } catch (err: any) {
    console.error("createReservationAction error:", err);
    return {
      success: false,
      error: err.message || "Lỗi hệ thống. Vui lòng thử lại sau.",
    };
  }
}
