import type { Booking } from '@/types';
import { BUSINESS_INFO } from '@/lib/business';
import { getCloudflareContext } from '@opennextjs/cloudflare';

declare global {
  interface CloudflareEnv {
    ADMIN_NOTIFY_EMAIL?: string;
    BREVO_API_KEY?: string;
    BREVO_SENDER_EMAIL?: string;
    BREVO_SENDER_NAME?: string;
    SALES_NOTIFY_EMAIL?: string;
  }
}

async function sendEmail(headers: HeadersInit, payload: Record<string, unknown>) {
  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Brevo API trả về HTTP ${response.status}`);
  }
}

/**
 * Send booking notifications via Brevo transactional email API (Edge-compatible fetch).
 */
export async function sendBookingNotification(booking: Booking): Promise<{ sent: boolean; reason?: string }> {
  const cloudflareEnv =
    process.env.NODE_ENV === 'production' ? getCloudflareContext().env : undefined;
  const apiKey = process.env.BREVO_API_KEY || cloudflareEnv?.BREVO_API_KEY;
  if (!apiKey) {
    return { sent: false, reason: 'BREVO_API_KEY chưa được cấu hình' };
  }

  const senderEmail =
    process.env.BREVO_SENDER_EMAIL || cloudflareEnv?.BREVO_SENDER_EMAIL || BUSINESS_INFO.email;
  const senderName =
    process.env.BREVO_SENDER_NAME || cloudflareEnv?.BREVO_SENDER_NAME || BUSINESS_INFO.brandName;
  const salesEmail =
    process.env.SALES_NOTIFY_EMAIL ||
    cloudflareEnv?.SALES_NOTIFY_EMAIL ||
    process.env.ADMIN_NOTIFY_EMAIL ||
    cloudflareEnv?.ADMIN_NOTIFY_EMAIL ||
    senderEmail;
  const typeLabel = booking.type === 'service' ? 'Bảo dưỡng / Xưởng dịch vụ' : 'Đặt lịch lái thử';

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'api-key': apiKey,
    Accept: 'application/json',
  };

  try {
    // 1. Notify Sales team
    await sendEmail(headers, {
      sender: { email: senderEmail, name: senderName },
      to: [{ email: salesEmail }],
      subject: `[${typeLabel}] Khách hàng ${booking.fullName} - ${booking.carName}`,
      htmlContent: `
        <h2>Yêu cầu ${typeLabel} mới</h2>
        <ul>
          <li><strong>Khách hàng:</strong> ${booking.fullName}</li>
          <li><strong>SĐT:</strong> ${booking.phone}</li>
          <li><strong>Email:</strong> ${booking.email}</li>
          <li><strong>Mẫu xe:</strong> ${booking.carName}</li>
          <li><strong>Chi nhánh:</strong> ${booking.branchName}</li>
          <li><strong>Ngày hẹn:</strong> ${booking.preferredDate}</li>
          <li><strong>Ghi chú:</strong> ${booking.note || 'Không có'}</li>
        </ul>
      `,
    });

    // 2. Confirm to Customer if email provided
    if (booking.email) {
      await sendEmail(headers, {
        sender: { email: senderEmail, name: senderName },
        to: [{ email: booking.email, name: booking.fullName }],
        subject: `Xác nhận ${typeLabel} tại ${BUSINESS_INFO.brandName}`,
        htmlContent: `
          <p>Xin chào <strong>${booking.fullName}</strong>,</p>
          <p>Chúng tôi đã tiếp nhận yêu cầu <strong>${typeLabel}</strong> cho mẫu xe <strong>${booking.carName}</strong> tại <strong>${booking.branchName}</strong> vào ngày <strong>${booking.preferredDate}</strong>.</p>
          <p>Chuyên viên tư vấn sẽ liên hệ với bạn qua số <strong>${booking.phone}</strong> trong thời gian sớm nhất.</p>
        `,
      });
    }

    return { sent: true };
  } catch (error) {
    return {
      sent: false,
      reason: error instanceof Error ? error.message : 'Lỗi gửi email Brevo',
    };
  }
}
