"use client";
import type { ServiceDivisionId } from "@/lib/data/services";

import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { EnquirySuccess } from "@/components/forms/EnquirySuccess";
import { FloatingField } from "@/components/forms/FloatingField";
import { PrimaryButton } from "@/components/primitives/PrimaryButton";
import { trackEvent } from "@/lib/analytics";
import { DIVISION_OPTIONS, enquirySchema, type EnquiryInput } from "@/lib/enquirySchema";

interface QuickEnquiryFormProps {
  turnstileSiteKey?: string;
  initialDivision?: ServiceDivisionId;
}

export function QuickEnquiryForm({
  turnstileSiteKey,
  initialDivision,
}: QuickEnquiryFormProps) {
  const mountedAtRef = useRef<number>(0);
  const startedTrackedRef = useRef(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      formType: "quick",
      name: "",
      email: "",
      phone: "",
      city: "",
      division: initialDivision ?? "interior-design",
      message: "",
      websiteUrl: "",
      startedAt: 1,
    },
  });

  useEffect(() => {
    mountedAtRef.current = Date.now();
  }, []);

  function markFormStart() {
    if (startedTrackedRef.current) return;
    startedTrackedRef.current = true;
    trackEvent("form_start", {
      page: "contact",
      ctaLocation: "quick_enquiry",
      formType: "quick_enquiry",
    });
  }

  async function onSubmit(values: EnquiryInput) {
    setSubmitError(null);
    const params = new URLSearchParams(window.location.search);

    const payload: EnquiryInput = {
      ...values,
      formType: "quick",
      startedAt: mountedAtRef.current || Date.now() - 2000,
      sourceUrl: window.location.href,
      utmSource: params.get("utm_source") ?? undefined,
      utmMedium: params.get("utm_medium") ?? undefined,
      utmCampaign: params.get("utm_campaign") ?? undefined,
    };

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await response.json()) as {
        ok: boolean;
        referenceId?: string;
        message?: string;
        error?: string;
      };

      if (!response.ok || !json.ok) {
        setSubmitError(
          json.error ?? "Unable to send your request. Please check your entries.",
        );
        return;
      }

      trackEvent("submit_short_form", {
        page: "contact",
        ctaLocation: "quick_enquiry",
        formType: "quick_enquiry",
      });

      setSubmittedResult({
        referenceId: json.referenceId ?? "VVA",
        message:
          json.message ?? "Thank you. Your consultation request has been received.",
      });
    } catch {
      setSubmitError("Network issue while sending inquiry. Please try again.");
    }
  }

  if (submittedResult) {
    return (
      <EnquirySuccess
        referenceId={submittedResult.referenceId}
        message={submittedResult.message}
        onReset={() => {
          reset();
          mountedAtRef.current = Date.now();
          setSubmittedResult(null);
        }}
      />
    );
  }

  return (
    <form
      onSubmit={(e) => {
        void handleSubmit(onSubmit)(e);
      }}
      onFocus={markFormStart}
      noValidate
      className="space-y-6"
    >
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="quick-websiteUrl">Leave this field empty</label>
        <input
          id="quick-websiteUrl"
          tabIndex={-1}
          autoComplete="off"
          {...register("websiteUrl")}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <FloatingField
          id="quick-name"
          label="Full Name"
          required
          placeholder="Your name"
          error={errors.name?.message}
          {...register("name")}
        />
        <FloatingField
          id="quick-email"
          type="email"
          label="Email Address"
          required
          placeholder="you@domain.com"
          error={errors.email?.message}
          {...register("email")}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <FloatingField
          id="quick-phone"
          type="tel"
          label="Phone Number"
          required
          placeholder="+91 98765 43210"
          error={errors.phone?.message}
          {...register("phone")}
        />
        <FloatingField
          id="quick-city"
          label="Project City"
          required
          placeholder="e.g., Ahmedabad / Mumbai"
          error={errors.city?.message}
          {...register("city")}
        />
      </div>

      <FloatingField
        as="select"
        id="quick-division"
        label="Division of Interest"
        required
        error={errors.division?.message}
        {...register("division")}
      >
        {DIVISION_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </FloatingField>

      <FloatingField
        as="textarea"
        id="quick-message"
        label="Project Overview"
        required
        placeholder="Tell us about your residence, office, or site..."
        error={errors.message?.message}
        {...register("message")}
      />

      {turnstileSiteKey ? (
        <div
          className="cf-turnstile"
          data-sitekey={turnstileSiteKey}
          data-theme="light"
        />
      ) : null}

      {submitError ? (
        <p role="alert" className="text-sm font-medium text-[#8B261D]">
          {submitError}
        </p>
      ) : null}

      <div className="pt-2">
        <PrimaryButton
          type="submit"
          label={isSubmitting ? "Sending Inquiry..." : "Request Consultation"}
          disabled={isSubmitting}
        />
      </div>
    </form>
  );
}
