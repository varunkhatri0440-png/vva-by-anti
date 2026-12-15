import { NextResponse, type NextRequest } from "next/server";
import { getWriteClient } from "@/lib/cms/client";
import { ENQUIRY_MIN_FILL_MS, enquirySchema } from "@/lib/enquirySchema";
import { sendEnquiryEmail } from "@/lib/mailer";
import { checkRateLimit } from "@/lib/rateLimit";

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

async function verifyTurnstile(token: string | undefined, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) return true;
  if (!token) return false;

  const formData = new URLSearchParams();
  formData.set("secret", secret);
  formData.set("response", token);
  if (ip !== "unknown") formData.set("remoteip", ip);

  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData.toString(),
    });
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`enquiry:${ip}`);

  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many consultation requests received. Please try again shortly.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      },
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please review the highlighted fields.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const data = parsed.data;

  // Reject hidden honeypot traps
  if (data.websiteUrl && data.websiteUrl.trim().length > 0) {
    return NextResponse.json(
      { ok: false, error: "Submission could not be accepted." },
      { status: 400 },
    );
  }

  // Reject instant synthetic submissions faster than human fill time
  const elapsedMs = Date.now() - data.startedAt;
  if (elapsedMs < ENQUIRY_MIN_FILL_MS) {
    return NextResponse.json(
      { ok: false, error: "Please take a moment to review your inquiry before sending." },
      { status: 400 },
    );
  }

  const turnstileValid = await verifyTurnstile(data.turnstileToken, ip);
  if (!turnstileValid) {
    return NextResponse.json(
      { ok: false, error: "Verification check did not succeed. Please retry." },
      { status: 400 },
    );
  }

  const referenceId = `VVA-${Date.now().toString(36).toUpperCase()}`;

  const writeClient = getWriteClient();
  if (writeClient) {
    try {
      await writeClient.create({
        _type: "enquiry",
        submittedAt: new Date().toISOString(),
        formType: data.formType,
        name: data.name,
        email: data.email,
        phone: data.phone,
        city: data.city,
        division: data.division,
        propertyType: data.propertyType ?? "",
        message: data.message,
        sourceUrl: data.sourceUrl ?? "",
      });
    } catch {
      // Do not drop inquiry if CMS audit log write fails transiently
    }
  }

  try {
    await sendEnquiryEmail(data, referenceId);
  } catch {
    // Mail failure handled gracefully when transport configured later
  }

  const webhookUrl = process.env.CRM_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          referenceId,
          submittedAt: new Date().toISOString(),
          ...data,
        }),
      });
    } catch {
      // Webhook forwarding best-effort
    }
  }

  return NextResponse.json({
    ok: true,
    referenceId,
    message:
      "Thank you. Your consultation request has been received by the VVA studio desk.",
  });
}
