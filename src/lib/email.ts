interface EnquiryEmailPayload {
  reference: string;
  customerName: string;
  mobileNumber: string;
  email?: string;
  travelDates: string;
  travellersCount: string;
  selectedPackage?: string;
  preferredDestinations?: string;
  hotelPreference?: string;
  budget?: string;
  specialRequirements?: string;
}

export function isResendConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY &&
      process.env.RESEND_FROM_EMAIL &&
      process.env.ADMIN_NOTIFICATION_EMAIL
  );
}

export async function sendEnquiryNotificationEmail(
  payload: EnquiryEmailPayload
): Promise<{ sent: boolean; error?: string }> {
  if (!isResendConfigured()) {
    return { sent: false, error: "Resend email provider is not configured." };
  }

  const html = `
    <h2>New Kashmir Travel Enquiry (${escapeHtml(payload.reference)})</h2>
    <p><strong>Customer:</strong> ${escapeHtml(payload.customerName)}</p>
    <p><strong>Mobile:</strong> ${escapeHtml(payload.mobileNumber)}</p>
    <p><strong>Email:</strong> ${escapeHtml(payload.email || "Not provided")}</p>
    <p><strong>Travel Dates:</strong> ${escapeHtml(payload.travelDates)}</p>
    <p><strong>Travellers:</strong> ${escapeHtml(payload.travellersCount)}</p>
    <p><strong>Package / Service:</strong> ${escapeHtml(payload.selectedPackage || "Customised Enquiry")}</p>
    <p><strong>Destinations:</strong> ${escapeHtml(payload.preferredDestinations || "Not specified")}</p>
    <p><strong>Hotel Preference:</strong> ${escapeHtml(payload.hotelPreference || "Not specified")}</p>
    <p><strong>Budget Note:</strong> ${escapeHtml(payload.budget || "Not specified")}</p>
    <p><strong>Special Requirements:</strong> ${escapeHtml(payload.specialRequirements || "None")}</p>
  `;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL,
        to: [process.env.ADMIN_NOTIFICATION_EMAIL],
        subject: `[Yaari Holidays] New Enquiry ${payload.reference} — ${payload.customerName}`,
        html,
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      return { sent: false, error: `Email delivery error (${res.status}): ${text.slice(0, 140)}` };
    }
    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : "Email request failed",
    };
  }
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
