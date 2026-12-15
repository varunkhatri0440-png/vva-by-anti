"use client";
import { usePathname } from "next/navigation";
import { LineIcon } from "@/components/primitives/LineIcon";
import { trackEvent } from "@/lib/analytics";

export function FloatingContact({
  phone,
  whatsapp,
}: {
  phone?: string;
  whatsapp?: string;
}) {
  const page = usePathname();
  const number = phone?.replace(/[^+\d]/g, "");
  const chat =
    whatsapp && /^https:\/\/(wa\.me|(?:api\.)?whatsapp\.com)\//i.test(whatsapp)
      ? whatsapp
      : null;
  if (page === "/contact" || (!number && !chat)) return null;
  return (
    <div className="contact-tools" data-inert-when-menu="">
      {number && (
        <a
          aria-label="Call VVA"
          href={`tel:${number}`}
          onClick={() => trackEvent("click_call", { page, ctaLocation: "floating" })}
        >
          <LineIcon name="phone" />
        </a>
      )}
      {chat && (
        <a
          aria-label="Chat on WhatsApp"
          href={chat}
          onClick={() => trackEvent("click_whatsapp", { page, ctaLocation: "floating" })}
        >
          <LineIcon name="chat" />
        </a>
      )}
    </div>
  );
}
