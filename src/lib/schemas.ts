/**
 * src/lib/schemas.ts
 * Zod v4 validation schemas dùng chung cho toàn bộ API routes.
 *
 * Nguyên tắc thiết kế:
 * - Dùng z.coerce.number() cho các trường số — tự động convert string "2" → 2
 *   (vì HTML form/select luôn trả về string)
 * - Dùng z.preprocess() để làm sạch image URL trước khi validate
 * - Zod v4 dùng `error` thay cho `required_error`/`invalid_type_error`/`errorMap`
 */

import { z } from "zod";

// ─────────────────────────────────────────────
// Helper: trả về Response JSON lỗi chuẩn 422
// ─────────────────────────────────────────────
export function zodErrorResponse(error: z.ZodError) {
  const fieldErrors = error.issues.map((e) => ({
    field: e.path.join("."),
    message: e.message,
  }));

  return Response.json(
    {
      success: false,
      error: "Dữ liệu không hợp lệ. Vui lòng kiểm tra lại các trường.",
      fieldErrors,
    },
    { status: 422 }
  );
}

// ─────────────────────────────────────────────
// Helper: validate URL ảnh (chấp nhận rỗng)
// Dùng preprocess để không bắn lỗi khi để trống
// ─────────────────────────────────────────────
const optionalImageUrl = z.preprocess(
  (val) => (val === null || val === undefined ? "" : val),
  z
    .string()
    .refine(
      (val) => val === "" || /^https?:\/\/.+/.test(val),
      "Hình ảnh phải là URL bắt đầu bằng http:// hoặc https://"
    )
    .default("")
);

// ─────────────────────────────────────────────
// MENU SCHEMAS
// ─────────────────────────────────────────────

export const MenuCategoryEnum = z.enum(
  ["espresso", "cold-brew", "pastries"] as const,
  { error: "Phân loại phải là một trong: espresso, cold-brew, pastries" }
);

export const CreateMenuItemSchema = z.object({
  title: z
    .string()
    .min(2, "Tên món phải có ít nhất 2 ký tự")
    .max(100, "Tên món tối đa 100 ký tự")
    .trim(),

  description: z
    .string()
    .min(5, "Mô tả phải có ít nhất 5 ký tự")
    .max(500, "Mô tả tối đa 500 ký tự")
    .trim(),

  // z.coerce.number() tự convert string "75000" → 75000
  // Cần thiết vì admin form dùng Number() nhưng đây là safety net
  price: z.coerce
    .number({ error: "Giá bán phải là số hợp lệ" })
    .int("Giá bán phải là số nguyên (VND)")
    .min(1000, "Giá bán tối thiểu là 1.000 đ")
    .max(10_000_000, "Giá bán tối đa là 10.000.000 đ"),

  category: MenuCategoryEnum,

  tag: z.string().max(50, "Tag tối đa 50 ký tự").trim().optional().default(""),

  image: optionalImageUrl,

  isAvailable: z.boolean().optional().default(true),
});

export const UpdateMenuItemSchema = CreateMenuItemSchema.partial();

export type CreateMenuItemInput = z.infer<typeof CreateMenuItemSchema>;
export type UpdateMenuItemInput = z.infer<typeof UpdateMenuItemSchema>;

// ─────────────────────────────────────────────
// BLOG SCHEMAS
// ─────────────────────────────────────────────

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const CreateBlogSchema = z.object({
  title: z
    .string()
    .min(5, "Tiêu đề phải có ít nhất 5 ký tự")
    .max(200, "Tiêu đề tối đa 200 ký tự")
    .trim(),

  slug: z
    .string()
    .min(3, "Slug phải có ít nhất 3 ký tự")
    .max(200, "Slug tối đa 200 ký tự")
    .regex(slugRegex, "Slug chỉ được chứa chữ thường, số và dấu gạch ngang"),

  excerpt: z
    .string()
    .max(500, "Tóm tắt tối đa 500 ký tự")
    .trim()
    .optional()
    .default(""),

  content: z
    .string()
    .min(20, "Nội dung phải có ít nhất 20 ký tự"),

  category: z
    .string()
    .min(2, "Tên chuyên mục phải có ít nhất 2 ký tự")
    .max(100, "Chuyên mục tối đa 100 ký tự")
    .trim(),

  image: optionalImageUrl,

  published: z.boolean().optional().default(false),
});

export const UpdateBlogSchema = CreateBlogSchema.partial();

export type CreateBlogInput = z.infer<typeof CreateBlogSchema>;
export type UpdateBlogInput = z.infer<typeof UpdateBlogSchema>;

// ─────────────────────────────────────────────
// RESERVATION SCHEMAS
// ─────────────────────────────────────────────

// Phone: hỗ trợ cả format 10 số (0912...) và 11 số (+84912...)
const phoneRegex = /^(0|\+84)[0-9]{8,10}$/;
const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

export const CreateReservationSchema = z.object({
  name: z
    .string()
    .min(2, "Họ tên phải có ít nhất 2 ký tự")
    .max(100, "Họ tên tối đa 100 ký tự")
    .trim(),

  email: z
    .string()
    .email("Địa chỉ email không hợp lệ")
    .toLowerCase(),

  phone: z
    .string()
    .regex(phoneRegex, "Số điện thoại không hợp lệ (VD: 0912345678)"),

  date: z
    .string()
    .regex(dateRegex, "Ngày phải theo định dạng YYYY-MM-DD"),

  timeSlot: z
    .string()
    .min(3, "Khung giờ không hợp lệ")
    .max(30, "Khung giờ tối đa 30 ký tự"),

  // FIX CHÍNH: z.coerce.number() tự động convert string "2" → số 2
  // HTML <select> luôn trả về string, đây là root cause của lỗi validation
  guestCount: z.coerce
    .number({ error: "Số khách phải là số hợp lệ" })
    .int("Số khách phải là số nguyên")
    .min(1, "Phải có ít nhất 1 khách")
    .max(20, "Tối đa 20 khách mỗi lần đặt")
    .optional()
    .default(2),

  note: z
    .string()
    .max(500, "Ghi chú tối đa 500 ký tự")
    .trim()
    .optional()
    .default(""),

  userId: z.string().cuid("userId không hợp lệ").optional().nullable(),
});

export const UpdateReservationStatusSchema = z.object({
  status: z.enum(
    ["PENDING", "CONFIRMED", "CANCELLED"] as const,
    { error: "Trạng thái phải là một trong: PENDING, CONFIRMED, CANCELLED" }
  ),
});

export type CreateReservationInput = z.infer<typeof CreateReservationSchema>;
export type UpdateReservationStatusInput = z.infer<typeof UpdateReservationStatusSchema>;
