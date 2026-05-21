/**
 * src/lib/email.ts
 * Dịch vụ gửi email sử dụng Resend SDK.
 *
 * Dev mode: Nếu RESEND_API_KEY không được cấu hình (hoặc là placeholder),
 * email sẽ được log ra console thay vì gửi thật — giúp dev không cần account Resend.
 *
 * Production: Thay RESEND_API_KEY bằng key thật từ https://resend.com/api-keys
 */

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM_EMAIL = "Midnight Brew <onboarding@resend.dev>";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@midnightbrew.com";
const CAFE_NAME = "Midnight Brew";
const CAFE_ADDRESS = "123 Phố Đêm, Quận 1, TP.HCM";

/** Kiểm tra xem có đang ở dev/demo mode không */
const isDemoMode =
  !process.env.RESEND_API_KEY ||
  process.env.RESEND_API_KEY === "re_your_api_key_here";

// ─────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────

export interface ReservationEmailData {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  timeSlot: string;
  guestCount: number;
  note?: string;
}

// ─────────────────────────────────────────────────────────
// HTML Templates
// ─────────────────────────────────────────────────────────

function baseLayout(title: string, content: string): string {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
</head>
<body style="margin:0;padding:0;background:#0d0d0d;font-family:'Helvetica Neue',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0d0d0d;padding:40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

          <!-- Header -->
          <tr>
            <td style="background:#1a1a1a;border-radius:16px 16px 0 0;padding:32px 40px;text-align:center;border-bottom:1px solid #2a2a2a;">
              <p style="margin:0;font-size:11px;letter-spacing:4px;text-transform:uppercase;color:#c8a96e;font-weight:600;">
                ☕ ${CAFE_NAME}
              </p>
              <h1 style="margin:8px 0 0;font-size:22px;font-weight:300;color:#f5f0e8;letter-spacing:1px;">
                ${title}
              </h1>
            </td>
          </tr>

          <!-- Content -->
          <tr>
            <td style="background:#1a1a1a;padding:36px 40px;">
              ${content}
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background:#141414;border-radius:0 0 16px 16px;padding:24px 40px;text-align:center;border-top:1px solid #2a2a2a;">
              <p style="margin:0;font-size:11px;color:#555;line-height:1.8;">
                ${CAFE_NAME} · ${CAFE_ADDRESS}<br />
                Email này được gửi tự động, vui lòng không reply.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function reservationInfoTable(data: ReservationEmailData): string {
  return `
    <table width="100%" cellpadding="0" cellspacing="0"
      style="background:#111;border-radius:12px;border:1px solid #2a2a2a;overflow:hidden;margin:20px 0;">
      ${row("Họ tên", data.name)}
      ${row("Số điện thoại", data.phone)}
      ${row("Ngày đặt bàn", data.date)}
      ${row("Khung giờ", data.timeSlot)}
      ${row("Số khách", `${data.guestCount} người`)}
      ${data.note ? row("Ghi chú", data.note) : ""}
    </table>`;
}

function row(label: string, value: string): string {
  return `
    <tr style="border-bottom:1px solid #2a2a2a;">
      <td style="padding:12px 20px;font-size:11px;text-transform:uppercase;letter-spacing:1px;color:#888;width:140px;white-space:nowrap;">
        ${label}
      </td>
      <td style="padding:12px 20px;font-size:13px;color:#f0ebe0;font-weight:500;">
        ${value}
      </td>
    </tr>`;
}

function ctaButton(text: string, href: string): string {
  return `
    <div style="text-align:center;margin:28px 0 8px;">
      <a href="${href}"
        style="display:inline-block;background:#c8a96e;color:#0d0d0d;text-decoration:none;
          font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;
          padding:14px 32px;border-radius:8px;">
        ${text}
      </a>
    </div>`;
}

// ─────────────────────────────────────────────────────────
// Template 1: Gửi cho khách khi đặt bàn thành công
// ─────────────────────────────────────────────────────────

function buildCustomerConfirmationEmail(data: ReservationEmailData): string {
  const content = `
    <p style="margin:0 0 8px;font-size:14px;color:#c8a96e;font-weight:600;">
      Xin chào, ${data.name}!
    </p>
    <p style="margin:0 0 20px;font-size:14px;color:#aaa;line-height:1.8;">
      Chúng tôi đã nhận được yêu cầu đặt bàn của bạn tại <strong style="color:#f0ebe0;">${CAFE_NAME}</strong>.
      Đặt bàn của bạn đang chờ xác nhận từ phía chúng tôi.
    </p>

    <p style="margin:0 0 4px;font-size:11px;text-transform:uppercase;letter-spacing:2px;color:#666;">
      Chi tiết đặt bàn
    </p>
    ${reservationInfoTable(data)}

    <p style="margin:20px 0 0;font-size:13px;color:#888;line-height:1.8;">
      Bạn sẽ nhận được email xác nhận khi chúng tôi phê duyệt lịch hẹn.
      Nếu cần thay đổi, hãy liên hệ chúng tôi qua <a href="mailto:${ADMIN_EMAIL}" style="color:#c8a96e;">${ADMIN_EMAIL}</a>.
    </p>
    <p style="margin:12px 0 0;font-size:13px;color:#aaa;">
      Hẹn gặp bạn tại <em style="color:#c8a96e;">${CAFE_NAME}</em> ☕
    </p>`;

  return baseLayout("Xác Nhận Đặt Bàn", content);
}

// ─────────────────────────────────────────────────────────
// Template 2: Gửi cho admin khi có đặt bàn mới
// ─────────────────────────────────────────────────────────

function buildAdminNotificationEmail(data: ReservationEmailData): string {
  const adminUrl = `${process.env.AUTH_URL || "http://localhost:3000"}/admin/reservations`;
  const content = `
    <p style="margin:0 0 20px;font-size:14px;color:#aaa;line-height:1.8;">
      Có yêu cầu đặt bàn mới cần được xét duyệt.
    </p>

    <p style="margin:0 0 4px;font-size:11px;text-transform:uppercase;letter-spacing:2px;color:#666;">
      Thông tin khách hàng
    </p>
    ${reservationInfoTable(data)}

    ${ctaButton("Xem & Duyệt Ngay →", adminUrl)}`;

  return baseLayout("Đặt Bàn Mới Cần Duyệt", content);
}

// ─────────────────────────────────────────────────────────
// Template 3: Gửi cho khách khi đặt bàn được xác nhận
// ─────────────────────────────────────────────────────────

function buildCustomerStatusEmail(
  data: ReservationEmailData,
  status: "CONFIRMED" | "CANCELLED"
): string {
  const isConfirmed = status === "CONFIRMED";

  const content = isConfirmed
    ? `
      <p style="margin:0 0 8px;font-size:14px;color:#4ade80;font-weight:600;">
        🎉 Đặt bàn của bạn đã được xác nhận!
      </p>
      <p style="margin:0 0 20px;font-size:14px;color:#aaa;line-height:1.8;">
        Xin chào <strong style="color:#f0ebe0;">${data.name}</strong>,
        chúng tôi rất vui được đón tiếp bạn tại <strong style="color:#f0ebe0;">${CAFE_NAME}</strong>.
      </p>
      ${reservationInfoTable(data)}
      <p style="margin:20px 0 0;font-size:13px;color:#888;line-height:1.8;">
        Vui lòng đến đúng giờ. Nếu cần hủy hoặc thay đổi, liên hệ chúng tôi trước ít nhất 2 giờ
        qua <a href="mailto:${ADMIN_EMAIL}" style="color:#c8a96e;">${ADMIN_EMAIL}</a>.
      </p>
      <p style="margin:12px 0 0;font-size:13px;color:#aaa;">
        Hẹn gặp bạn tối nay ☕
      </p>`
    : `
      <p style="margin:0 0 8px;font-size:14px;color:#f87171;font-weight:600;">
        Rất tiếc, đặt bàn của bạn đã bị hủy.
      </p>
      <p style="margin:0 0 20px;font-size:14px;color:#aaa;line-height:1.8;">
        Xin chào <strong style="color:#f0ebe0;">${data.name}</strong>,
        chúng tôi rất tiếc phải thông báo rằng đặt bàn của bạn tại
        <strong style="color:#f0ebe0;">${CAFE_NAME}</strong> đã không thể thực hiện được.
      </p>
      ${reservationInfoTable(data)}
      <p style="margin:20px 0 0;font-size:13px;color:#888;line-height:1.8;">
        Nếu có thắc mắc, hãy liên hệ chúng tôi qua
        <a href="mailto:${ADMIN_EMAIL}" style="color:#c8a96e;">${ADMIN_EMAIL}</a>.
        Chúng tôi mong được đón bạn vào dịp khác!
      </p>`;

  const title = isConfirmed ? "Đặt Bàn Đã Được Xác Nhận ✓" : "Thông Báo Hủy Đặt Bàn";
  return baseLayout(title, content);
}

// ─────────────────────────────────────────────────────────
// Email sender functions (public API)
// ─────────────────────────────────────────────────────────

/**
 * Gửi email xác nhận cho khách + thông báo cho admin khi đặt bàn mới.
 * Không throw — lỗi email không làm fail API.
 */
export async function sendReservationCreatedEmails(
  data: ReservationEmailData
): Promise<void> {
  if (isDemoMode) {
    console.log("\n📧 [Email Demo Mode] Emails would be sent:");
    console.log(`  → Customer: ${data.email} — Reservation confirmation`);
    console.log(`  → Admin: ${ADMIN_EMAIL} — New reservation notification`);
    console.log("  ℹ  Set RESEND_API_KEY in .env to enable real email sending.\n");
    return;
  }

  try {
    await Promise.allSettled([
      // Email cho khách
      resend.emails.send({
        from: FROM_EMAIL,
        to: data.email,
        subject: `[${CAFE_NAME}] Xác nhận đặt bàn - ${data.date} ${data.timeSlot}`,
        html: buildCustomerConfirmationEmail(data),
      }),

      // Thông báo cho admin
      resend.emails.send({
        from: FROM_EMAIL,
        to: ADMIN_EMAIL,
        subject: `[Midnight Brew] Đặt bàn mới từ ${data.name} — ${data.date}`,
        html: buildAdminNotificationEmail(data),
      }),
    ]);

    console.log(`📧 Emails sent for reservation ${data.id}`);
  } catch (err) {
    // Email lỗi không nên làm crash API — chỉ log
    console.error("❌ Email sending failed:", err);
  }
}

/**
 * Gửi email cập nhật trạng thái cho khách khi đặt bàn được duyệt/hủy.
 * Không throw — lỗi email không làm fail API.
 */
export async function sendReservationStatusEmail(
  data: ReservationEmailData,
  status: "CONFIRMED" | "CANCELLED"
): Promise<void> {
  if (isDemoMode) {
    const label = status === "CONFIRMED" ? "CONFIRMED ✓" : "CANCELLED ✗";
    console.log(`\n📧 [Email Demo Mode] Status update email would be sent:`);
    console.log(`  → Customer: ${data.email} — Reservation ${label}`);
    console.log("  ℹ  Set RESEND_API_KEY in .env to enable real email sending.\n");
    return;
  }

  try {
    const subject =
      status === "CONFIRMED"
        ? `[${CAFE_NAME}] Đặt bàn của bạn đã được xác nhận ✓`
        : `[${CAFE_NAME}] Thông báo hủy đặt bàn`;

    await resend.emails.send({
      from: FROM_EMAIL,
      to: data.email,
      subject,
      html: buildCustomerStatusEmail(data, status),
    });

    console.log(`📧 Status email (${status}) sent to ${data.email}`);
  } catch (err) {
    console.error("❌ Status email sending failed:", err);
  }
}
