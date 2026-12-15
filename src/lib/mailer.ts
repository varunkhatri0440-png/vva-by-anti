import { Resend } from "resend";
import type { EnquiryInput } from "@/lib/enquirySchema";

export async function sendEnquiryEmail(
  payload: EnquiryInput,
  referenceId: string,
): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.EMAIL_PROVIDER_API_KEY?.trim();
  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim();

  if (!apiKey || !toEmail) {
    return { sent: false, reason: "Email transport not configured" };
  }

  const resend = new Resend(apiKey);
  const subject = `[VVA Enquiry · ${referenceId}] ${payload.division} — ${payload.name} (${payload.city})`;

  const lines = [
    `Reference: ${referenceId}`,
    `Form Type: ${payload.formType}`,
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
    `City: ${payload.city}`,
    `Division: ${payload.division}`,
    payload.propertyType ? `Property Type: ${payload.propertyType}` : null,
    payload.approxAreaSqFt ? `Approx Area: ${payload.approxAreaSqFt}` : null,
    payload.timelineNote ? `Preferred Timing: ${payload.timelineNote}` : null,
    payload.sourceUrl ? `Source URL: ${payload.sourceUrl}` : null,
    payload.utmSource ? `UTM Source: ${payload.utmSource}` : null,
    "",
    "Message:",
    payload.message,
  ]
    .filter((l): l is string => l !== null)
    .join("\n");

  await resend.emails.send({
    from: "VVA Website <noreply@vvainteriors.example>",
    to: toEmail,
    replyTo: payload.email,
    subject,
    text: lines,
  });

  return { sent: true };
}
